import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import {
  auditLayoutComponents,
  isFailedLayoutState,
  isLayoutDarkModePassed,
  isLayoutLongKoreanPassed,
} from "./audit-demo-layout.mjs";

const baseUrl = process.env.UI_AUDIT_URL ?? "http://127.0.0.1:3001/demo";
const outputDir = path.resolve("artifacts/ui-audit");

const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const tabs = [
  "Foundations",
  "Display",
  "Feedback",
  "Inputs",
  "Layout",
  "Navigation",
  "Overlay",
];

async function collectLayoutState(page, label) {
  return page.evaluate((currentLabel) => {
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;

    const isVisible = (element) => {
      const style = window.getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return (
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        Number(style.opacity) !== 0 &&
        rect.width > 0 &&
        rect.height > 0 &&
        rect.bottom >= 0 &&
        rect.right >= 0 &&
        rect.top <= viewportHeight &&
        rect.left <= viewportWidth
      );
    };

    const describe = (element) => ({
      tag: element.tagName.toLowerCase(),
      role: element.getAttribute("role"),
      slot: element.getAttribute("data-slot"),
      className: typeof element.className === "string" ? element.className : "",
      text: (element.textContent || element.getAttribute("aria-label") || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 90),
    });

    const interactiveName = (element) => {
      const ariaLabel = element.getAttribute("aria-label");
      if (ariaLabel?.trim()) return ariaLabel.trim();

      const ariaLabelledBy = element.getAttribute("aria-labelledby");
      if (ariaLabelledBy) {
        const text = ariaLabelledBy
          .split(/\s+/)
          .map((id) => document.getElementById(id)?.textContent ?? "")
          .join(" ")
          .trim();
        if (text) return text;
      }

      const id = element.getAttribute("id");
      if (id) {
        const label = document.querySelector(`label[for="${CSS.escape(id)}"]`);
        const text = label?.textContent?.trim();
        if (text) return text;
      }

      if ("labels" in element && element.labels?.length) {
        const text = Array.from(element.labels)
          .map((label) => label.textContent ?? "")
          .join(" ")
          .trim();
        if (text) return text;
      }

      const placeholder = element.getAttribute("placeholder");
      if (placeholder?.trim()) return placeholder.trim();

      const value = element.getAttribute("value");
      if (value?.trim()) return value.trim();

      return (element.textContent ?? "").trim();
    };

    const isInsideOverflowContainer = (element) => {
      let parent = element.parentElement;
      while (parent && parent !== document.body) {
        const style = window.getComputedStyle(parent);
        if (
          ["auto", "scroll", "hidden", "clip"].includes(style.overflowX) ||
          ["auto", "scroll", "hidden", "clip"].includes(style.overflowY)
        ) {
          return true;
        }
        parent = parent.parentElement;
      }
      return false;
    };

    const overflowElements = Array.from(document.body.querySelectorAll("*"))
      .filter(isVisible)
      .map((element) => ({ element, rect: element.getBoundingClientRect() }))
      .filter(({ rect }) => rect.left < -2 || rect.right > viewportWidth + 2)
      .filter(({ element }) => !isInsideOverflowContainer(element))
      .filter(({ element }) => {
        const tag = element.tagName.toLowerCase();
        return !["html", "body", "script", "style"].includes(tag);
      })
      .slice(0, 20)
      .map(({ element, rect }) => ({
        ...describe(element),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
      }));

    const clippingElements = Array.from(
      document.querySelectorAll(
        "button,a,[role='tab'],[data-slot='badge'],[data-slot='button'],[data-slot='input'],label"
      )
    )
      .filter(isVisible)
      .filter((element) => element.scrollWidth > element.clientWidth + 2)
      .slice(0, 20)
      .map((element) => ({
        ...describe(element),
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }));

    const emptyInteractiveNames = Array.from(
      document.querySelectorAll("button,a,input,[role='tab']")
    )
      .filter(isVisible)
      .filter((element) => !interactiveName(element))
      .slice(0, 20)
      .map(describe);

    return {
      label: currentLabel,
      title: document.title,
      documentOverflowX:
        document.documentElement.scrollWidth - document.documentElement.clientWidth,
      bodyOverflowX: document.body.scrollWidth - document.body.clientWidth,
      overflowElements,
      clippingElements,
      emptyInteractiveNames,
      activeTab:
        document.querySelector("[role='tab'][aria-selected='true']")?.textContent?.trim() ??
        null,
    };
  }, label);
}

async function screenshot(page, name) {
  await page.screenshot({
    path: path.join(outputDir, `${name}.png`),
    fullPage: true,
  });
}

async function clickTab(page, tabName) {
  await page.getByRole("tab", { name: tabName }).click();
  await page.waitForTimeout(250);
}

async function auditTabs(page, viewportName, report) {
  for (const tabName of tabs) {
    await clickTab(page, tabName);
    const key = `${viewportName}-${tabName.toLowerCase()}`;
    await screenshot(page, key);
    report.states.push(await collectLayoutState(page, key));
  }
}

async function auditInputs(page, viewportName, report) {
  await clickTab(page, "Inputs");
  const selectRoot = page.locator("[data-slot='select']").first();
  await selectRoot.locator("[data-slot='select-trigger']").click();
  await page.waitForTimeout(150);
  const selectOptionCount = await page.locator("[data-slot='select-option']").count();
  const selectHasCustomScrollArea = await page
    .locator("[data-slot='select-content'] [data-custom-scroll-area='viewport']")
    .count();
  await page.getByRole("option", { name: /Weekly report/ }).click();
  await page.waitForTimeout(150);

  const slider = page.locator("[data-slot='slider']").first();
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(150);
  const extendedInputState = await page.evaluate(() => {
    const select = document.querySelector("[data-slot='select']");
    const selectTrigger = select?.querySelector("[data-slot='select-trigger']");
    const sliderRoot = document.querySelector("[data-slot='slider']");
    const sliderRange = sliderRoot?.querySelector("[data-slot='slider-range']");
    const sliderThumb = sliderRoot?.querySelector("[data-slot='slider-thumb']");

    return {
      selectCount: document.querySelectorAll("[data-slot='select']").length,
      selectTriggerRadius: selectTrigger
        ? getComputedStyle(selectTrigger).borderRadius
        : null,
      selectValue: select?.querySelector("[data-slot='select-value']")?.textContent?.trim() ?? "",
      sliderCount: document.querySelectorAll("[data-slot='slider']").length,
      sliderValue: Number(sliderRoot?.getAttribute("aria-valuenow") ?? "0"),
      sliderRangeWidth: sliderRange ? getComputedStyle(sliderRange).width : "",
      sliderThumbVisible: sliderThumb
        ? sliderThumb.getBoundingClientRect().width > 0
        : false,
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "extended-input-components",
    selectOptionCount,
    selectHasCustomScrollArea,
    ...extendedInputState,
  });

  await page.getByRole("button", { name: "Submit form" }).click();
  await page.waitForTimeout(300);
  report.states.push(await collectLayoutState(page, `${viewportName}-inputs-errors`));
  report.interactions.push({
    viewport: viewportName,
    name: "form-empty-submit",
    errorMessages: await page.locator("[data-slot='form-message']").count(),
  });
  await screenshot(page, `${viewportName}-inputs-errors`);

  await page.getByLabel("이름 *").fill("홍길동");
  await page.getByLabel("이메일 *").fill("allim@example.com");
  await page.getByLabel("비밀번호 *").fill("password123");
  await page.getByText("서비스 이용 약관에 동의합니다").click();
  await page.getByRole("button", { name: "Submit form" }).click();
  await page.waitForTimeout(600);
  report.interactions.push({
    viewport: viewportName,
    name: "form-valid-submit",
    toastVisible: await page.getByText("폼 제출 완료").isVisible().catch(() => false),
  });
  await screenshot(page, `${viewportName}-inputs-valid-submit`);
}

async function auditContentFeatures(page, viewportName, report) {
  await clickTab(page, "Foundations");
  report.interactions.push({
    viewport: viewportName,
    name: "color-tokens",
    blue500Visible: await page.getByText("blue-500").first().isVisible().catch(() => false),
    successVisible: await page.getByText("success").first().isVisible().catch(() => false),
    warningVisible: await page.getByText("warning").first().isVisible().catch(() => false),
  });
  const scrollbarState = await page.evaluate(() => {
    const sample = document.querySelector("[data-scrollbar-demo='bar-only']");
    if (!sample) {
      return {
        sampleExists: false,
        isBarOnlySample: false,
        hasVisibleBar: false,
        usesCustomThumb: false,
        hasNoControls: false,
      };
    }

    const rect = sample.getBoundingClientRect();
    const style = window.getComputedStyle(sample);
    const documentStyle = window.getComputedStyle(document.documentElement);
    const customScrollbarSize = Number.parseFloat(
      documentStyle.getPropertyValue("--scrollbar-size")
    );
    const resolveColor = (variableName) => {
      const resolver = document.createElement("div");
      resolver.style.backgroundColor = `var(${variableName})`;
      document.body.appendChild(resolver);
      const color = window.getComputedStyle(resolver).backgroundColor;
      resolver.remove();
      return color;
    };
    const customScrollbarThumb = resolveColor("--scrollbar-thumb");
    const isTransparent = (value) =>
      value === "transparent" || value === "rgba(0, 0, 0, 0)";

    return {
      sampleExists: true,
      isBarOnlySample:
        Math.abs(rect.width - customScrollbarSize) < 0.5 &&
        rect.height >= 48 &&
        (sample.textContent ?? "").trim().length === 0,
      hasVisibleBar: !isTransparent(style.backgroundColor),
      usesCustomThumb: style.backgroundColor === customScrollbarThumb,
      hasNoControls: sample.querySelectorAll("*").length === 0,
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "custom-scrollbar-preview",
    ...scrollbarState,
  });
  const globalScrollbarState = await page.evaluate(() => {
    const root = document.querySelector("[data-custom-scrollbar='global']");
    const thumb = document.querySelector("[data-custom-scrollbar-thumb='global']");
    const rootStyle = root ? window.getComputedStyle(root) : null;
    const thumbStyle = thumb ? window.getComputedStyle(thumb) : null;
    const resolveColor = (variableName) => {
      const resolver = document.createElement("div");
      resolver.style.backgroundColor = `var(${variableName})`;
      document.body.appendChild(resolver);
      const color = window.getComputedStyle(resolver).backgroundColor;
      resolver.remove();
      return color;
    };
    const customScrollbarThumb = resolveColor("--scrollbar-thumb");
    const isTransparent = (value) =>
      value === "transparent" || value === "rgba(0, 0, 0, 0)";
    const result = {
      pageIsScrollable: document.documentElement.scrollHeight > window.innerHeight,
      hasGlobalCustomScrollbar: Boolean(root),
      hasOnlyVisibleThumb: Boolean(thumb) && root?.children.length === 1,
      hasTransparentRoot: rootStyle ? isTransparent(rootStyle.backgroundColor) : false,
      hasVisibleThumb: thumbStyle ? !isTransparent(thumbStyle.backgroundColor) : false,
      usesCustomThumb: thumbStyle?.backgroundColor === customScrollbarThumb,
      hidesNativeWindowScrollbar:
        document.documentElement.classList.contains("scrollbar-native-hidden") &&
        document.body.classList.contains("scrollbar-native-hidden"),
    };
    return result;
  });
  report.interactions.push({
    viewport: viewportName,
    name: "global-scrollbar",
    ...globalScrollbarState,
  });

  await clickTab(page, "Display");
  const carouselRoot = page.locator("[data-slot='carousel']").first();
  await page.getByRole("button", { name: "Next carousel item" }).click();
  await page.waitForTimeout(250);
  const carouselState = await carouselRoot.evaluate((root) => {
    const controls = Array.from(
      root.querySelectorAll("[data-slot='carousel-next'],[data-slot='carousel-previous']")
    );

    return {
      visible: root.getBoundingClientRect().height > 0,
      itemCount: root.querySelectorAll("[data-slot='carousel-item']").length,
      controlCount: controls.length,
      controlRadius: controls.map((control) => getComputedStyle(control).borderRadius),
    };
  }).catch(() => ({
    visible: false,
    itemCount: 0,
    controlCount: 0,
    controlRadius: [],
  }));
  report.interactions.push({
    viewport: viewportName,
    name: "carousel-controls",
    ...carouselState,
  });

  const displayComponentState = await page.evaluate(() => {
    const emptyState = document.querySelector("[data-slot='empty-state']");
    const dataTable = document.querySelector("[data-slot='data-table']");

    return {
      emptyStateVisible: emptyState
        ? emptyState.getBoundingClientRect().height > 0
        : false,
      emptyStateRadius: emptyState ? getComputedStyle(emptyState).borderRadius : null,
      dataTableVisible: dataTable
        ? dataTable.getBoundingClientRect().height > 0
        : false,
      dataTableRowCount: dataTable?.querySelectorAll("[data-slot='data-table-row']").length ?? 0,
      dataTableHeaderCount:
        dataTable?.querySelectorAll("[data-slot='data-table-header-cell']").length ?? 0,
      dataTableHasCustomScrollArea: Boolean(
        dataTable?.querySelector("[data-custom-scroll-area='viewport']")
      ),
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "display-data-components",
    ...displayComponentState,
  });

  report.interactions.push({
    viewport: viewportName,
    name: "markdown-render",
    headingVisible: await page.getByRole("heading", { name: "Markdown Preview" }).isVisible().catch(() => false),
    tableCount: await page.locator("table").count(),
    codeBlockCount: await page.locator("pre code").count(),
    taskCheckboxCount: await page.locator("[data-slot='markdown'] [data-slot='checkbox']").count(),
    nativeTaskCheckboxCount: await page.locator("[data-slot='markdown'] input[type='checkbox']").count(),
    strikethroughCount: await page.locator("del").count(),
  });

  const listRoot = page.locator("[data-list-viewer='infinite']").first();
  const listViewport = listRoot.locator("[data-custom-scroll-area='viewport']").first();
  const listBeforeCount = await listRoot.locator("[data-list-viewer-item]").count();
  await listViewport.evaluate((element) => {
    element.scrollTop = element.scrollHeight;
  }).catch(() => undefined);
  await page.waitForTimeout(700);
  report.interactions.push({
    viewport: viewportName,
    name: "infinite-list-viewer",
    beforeCount: listBeforeCount,
    afterCount: await listRoot.locator("[data-list-viewer-item]").count(),
    imageCount: await listRoot.locator("img").count(),
    hasCustomScrollbar: await listRoot.locator("[data-custom-scrollbar-thumb='vertical']").count(),
  });

  await clickTab(page, "Feedback");
  const alertComponentState = await page.evaluate(() => {
    const alerts = Array.from(document.querySelectorAll("[data-slot='alert']"));

    return {
      alertCount: alerts.length,
      alertTitleCount: document.querySelectorAll("[data-slot='alert-title']").length,
      alertRadius: alerts.map((alert) => getComputedStyle(alert).borderRadius),
      alertHasVisibleText: alerts.every((alert) => (alert.textContent ?? "").trim().length > 0),
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "alert-components",
    ...alertComponentState,
  });

  await page.getByRole("button", { name: "Info toast" }).click();
  await page.waitForTimeout(350);
  const toastDesignState = await page.evaluate(() => {
    const toasts = Array.from(document.querySelectorAll("[data-sonner-toast]"));
    const toast = toasts.at(-1);
    const isTransparent = (value) =>
      value === "transparent" || value === "rgba(0, 0, 0, 0)";

    if (!toast) {
      return {
        visible: false,
        iconCount: -1,
        cursorPointer: false,
        hasThemeBackground: false,
        hasThemeText: false,
        darkHasThemeBackground: false,
        darkHasThemeText: false,
        darkColorChanges: false,
      };
    }

    const lightStyle = window.getComputedStyle(toast);
    const lightBackground = lightStyle.backgroundColor;
    const lightColor = lightStyle.color;
    const hadDarkClass = document.documentElement.classList.contains("dark");
    document.documentElement.classList.add("dark");
    const darkStyle = window.getComputedStyle(toast);
    const darkBackground = darkStyle.backgroundColor;
    const darkColor = darkStyle.color;
    if (!hadDarkClass) document.documentElement.classList.remove("dark");

    return {
      visible: true,
      iconCount: toast.querySelectorAll("svg,[data-icon]").length,
      cursorPointer: lightStyle.cursor === "pointer",
      hasThemeBackground: !isTransparent(lightBackground),
      hasThemeText: !isTransparent(lightColor),
      darkHasThemeBackground: !isTransparent(darkBackground),
      darkHasThemeText: !isTransparent(darkColor),
      darkColorChanges:
        lightBackground !== darkBackground || lightColor !== darkColor,
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "toast-design",
    ...toastDesignState,
  });

  await clickTab(page, "Navigation");
  const navigationComponentState = await page.evaluate(() => {
    const breadcrumb = document.querySelector("[data-slot='breadcrumb']");
    const page = breadcrumb?.querySelector("[data-slot='breadcrumb-page']");

    return {
      breadcrumbVisible: breadcrumb
        ? breadcrumb.getBoundingClientRect().height > 0
        : false,
      breadcrumbItemCount:
        breadcrumb?.querySelectorAll("[data-slot='breadcrumb-item']").length ?? 0,
      breadcrumbSeparatorCount:
        breadcrumb?.querySelectorAll("[data-slot='breadcrumb-separator']").length ?? 0,
      breadcrumbCurrentPage: page?.textContent?.trim() ?? "",
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "navigation-components",
    ...navigationComponentState,
  });

  await auditLayoutComponents({ page, viewportName, report, clickTab });
}

async function auditOverlay(page, viewportName, report) {
  await clickTab(page, "Overlay");

  await page.getByRole("button", { name: "Edit profile" }).click();
  await page.waitForTimeout(250);
  report.states.push(await collectLayoutState(page, `${viewportName}-dialog-edit`));
  await screenshot(page, `${viewportName}-dialog-edit`);
  await page.getByRole("button", { name: "Cancel" }).click();
  await page.waitForTimeout(150);

  await page.getByRole("button", { name: "Long terms" }).click();
  await page.waitForTimeout(250);
  const longDialogState = await page.evaluate(() => {
    const dialog = document.querySelector("[role='dialog']");
    if (!dialog) return null;
    const viewport = dialog.querySelector("[data-custom-scroll-area='viewport']");
    const rect = dialog.getBoundingClientRect();
    const scrollsVertically = viewport
      ? viewport.scrollHeight > viewport.clientHeight + 1
      : false;
    return {
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      withinViewport:
        rect.left >= -1 &&
        rect.top >= -1 &&
        rect.right <= window.innerWidth + 1 &&
        rect.bottom <= window.innerHeight + 1,
      scrollsVertically,
      hasCustomScrollbar: Boolean(
        dialog.querySelector("[data-custom-scrollbar-thumb='vertical']")
      ),
      hidesNativeScrollbar: Boolean(viewport?.classList.contains("scrollbar-native-hidden")),
    };
  });
  report.interactions.push({
    viewport: viewportName,
    name: "long-dialog",
    ...longDialogState,
  });
  report.states.push(await collectLayoutState(page, `${viewportName}-dialog-long`));
  await screenshot(page, `${viewportName}-dialog-long`);
  await page.getByRole("button", { name: "Agree" }).click();
  await page.waitForTimeout(150);

  await page.getByRole("button", { name: "Required action" }).click();
  await page.waitForTimeout(200);
  await screenshot(page, `${viewportName}-dialog-required`);
  await page.getByRole("button", { name: "Confirm" }).click();
  await page.waitForTimeout(150);

  await page.getByRole("button", { name: "Complex menu" }).click();
  await page.waitForTimeout(200);
  report.states.push(await collectLayoutState(page, `${viewportName}-dropdown-complex`));
  await screenshot(page, `${viewportName}-dropdown-complex`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);

  await page.getByRole("button", { name: "Checkbox menu" }).click();
  await page.waitForTimeout(200);
  await screenshot(page, `${viewportName}-dropdown-checkbox`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);

  await page.getByRole("button", { name: "Radio menu" }).click();
  await page.waitForTimeout(200);
  await screenshot(page, `${viewportName}-dropdown-radio`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);

  await page.getByRole("button", { name: "Open popover" }).click();
  await page.waitForTimeout(200);
  report.states.push(await collectLayoutState(page, `${viewportName}-popover`));
  await screenshot(page, `${viewportName}-popover`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(100);

  await page.getByRole("button", { name: "top" }).hover();
  await page.waitForTimeout(300);
  report.states.push(await collectLayoutState(page, `${viewportName}-tooltip-top`));
  await screenshot(page, `${viewportName}-tooltip-top`);
}

async function auditViewport(browser, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  const report = {
    viewport,
    states: [],
    interactions: [],
    consoleErrors,
    pageErrors,
  };

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await auditTabs(page, viewport.name, report);
  await auditContentFeatures(page, viewport.name, report);
  await auditInputs(page, viewport.name, report);
  await auditOverlay(page, viewport.name, report);
  await context.close();

  return report;
}

function summarize(reports) {
  const states = reports.flatMap((report) => report.states);
  const interactions = reports.flatMap((report) => report.interactions);
  const consoleErrors = reports.flatMap((report) => report.consoleErrors);
  const pageErrors = reports.flatMap((report) => report.pageErrors);
  const overflowStates = states.filter(
    (state) =>
      state.documentOverflowX > 1 ||
      state.bodyOverflowX > 1 ||
      state.overflowElements.length > 0
  );
  const clippingStates = states.filter((state) => state.clippingElements.length > 0);
  const unnamedStates = states.filter((state) => state.emptyInteractiveNames.length > 0);
  const layoutStates = interactions.filter(
    (item) => item.name === "layout-components"
  );

  return {
    checkedViewports: reports.map((report) => report.viewport.name),
    checkedStates: states.length,
    checkedInteractions: interactions.length,
    screenshots: states.length + interactions.length,
    consoleErrorCount: consoleErrors.length,
    pageErrorCount: pageErrors.length,
    overflowStateCount: overflowStates.length,
    clippingStateCount: clippingStates.length,
    unnamedInteractiveStateCount: unnamedStates.length,
    failedFormValidationStates: interactions.filter(
      (item) => item.name === "form-empty-submit" && item.errorMessages < 4
    ),
    failedValidSubmitStates: interactions.filter(
      (item) => item.name === "form-valid-submit" && !item.toastVisible
    ),
    failedExtendedInputStates: interactions.filter(
      (item) =>
        item.name === "extended-input-components" &&
        (item.selectCount < 1 ||
          item.selectOptionCount < 4 ||
          item.selectHasCustomScrollArea < 1 ||
          item.selectTriggerRadius !== "0px" ||
          item.selectValue !== "Weekly report" ||
          item.sliderCount < 1 ||
          item.sliderValue <= 42 ||
          !item.sliderRangeWidth ||
          !item.sliderThumbVisible)
    ),
    failedLongDialogs: interactions.filter(
      (item) =>
        item.name === "long-dialog" &&
        (!item.withinViewport ||
          !item.hidesNativeScrollbar ||
          (item.scrollsVertically && !item.hasCustomScrollbar))
    ),
    failedColorTokenStates: interactions.filter(
      (item) =>
        item.name === "color-tokens" &&
        (!item.blue500Visible || !item.successVisible || !item.warningVisible)
    ),
    failedScrollbarStates: interactions.filter(
      (item) =>
        item.name === "custom-scrollbar-preview" &&
        (!item.sampleExists ||
          !item.isBarOnlySample ||
          !item.hasVisibleBar ||
          !item.usesCustomThumb ||
          !item.hasNoControls)
    ),
    failedGlobalScrollbarStates: interactions.filter(
      (item) =>
        item.name === "global-scrollbar" &&
        (!item.pageIsScrollable ||
          !item.hasGlobalCustomScrollbar ||
          !item.hasOnlyVisibleThumb ||
          !item.hasTransparentRoot ||
          !item.hasVisibleThumb ||
          !item.usesCustomThumb ||
          !item.hidesNativeWindowScrollbar)
    ),
    failedMarkdownStates: interactions.filter(
      (item) =>
        item.name === "markdown-render" &&
        (!item.headingVisible ||
          item.tableCount < 1 ||
          item.codeBlockCount < 1 ||
          item.taskCheckboxCount < 2 ||
          item.nativeTaskCheckboxCount !== 0 ||
          item.strikethroughCount < 1)
    ),
    failedCarouselStates: interactions.filter(
      (item) =>
        item.name === "carousel-controls" &&
        (!item.visible ||
          item.itemCount < 3 ||
          item.controlCount < 2 ||
          item.controlRadius.some((value) => value !== "0px"))
    ),
    failedDisplayDataStates: interactions.filter(
      (item) =>
        item.name === "display-data-components" &&
        (!item.emptyStateVisible ||
          item.emptyStateRadius !== "0px" ||
          !item.dataTableVisible ||
          item.dataTableRowCount < 3 ||
          item.dataTableHeaderCount < 5 ||
          !item.dataTableHasCustomScrollArea)
    ),
    failedInfiniteListStates: interactions.filter(
      (item) =>
        item.name === "infinite-list-viewer" &&
        (item.beforeCount < 8 ||
          item.afterCount <= item.beforeCount ||
          item.imageCount < item.afterCount ||
          item.hasCustomScrollbar < 1)
    ),
    failedToastDesignStates: interactions.filter(
      (item) =>
        item.name === "toast-design" &&
        (!item.visible ||
          item.iconCount !== 0 ||
          !item.cursorPointer ||
          !item.hasThemeBackground ||
          !item.hasThemeText ||
          !item.darkHasThemeBackground ||
          !item.darkHasThemeText ||
          !item.darkColorChanges)
    ),
    failedAlertStates: interactions.filter(
      (item) =>
        item.name === "alert-components" &&
        (item.alertCount < 2 ||
          item.alertTitleCount < 2 ||
          !item.alertHasVisibleText ||
          item.alertRadius.some((value) => value !== "0px"))
    ),
    failedNavigationStates: interactions.filter(
      (item) =>
        item.name === "navigation-components" &&
        (!item.breadcrumbVisible ||
          item.breadcrumbItemCount < 4 ||
          item.breadcrumbSeparatorCount < 3 ||
          item.breadcrumbCurrentPage !== "Policy update")
    ),
    layoutLongKoreanCheckPass:
      layoutStates.length > 0 && layoutStates.every(isLayoutLongKoreanPassed),
    layoutDarkModeCheckPass:
      layoutStates.length > 0 && layoutStates.every(isLayoutDarkModePassed),
    failedLayoutLongKoreanStates: layoutStates.filter(
      (item) => !isLayoutLongKoreanPassed(item)
    ),
    failedLayoutDarkModeStates: layoutStates.filter(
      (item) => !isLayoutDarkModePassed(item)
    ),
    failedLayoutStates: interactions.filter(isFailedLayoutState),
    overflowSamples: overflowStates.slice(0, 5),
    clippingSamples: clippingStates.slice(0, 5),
    unnamedSamples: unnamedStates.slice(0, 5),
  };
}

await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const reports = [];
try {
  for (const viewport of viewports) {
    reports.push(await auditViewport(browser, viewport));
  }
} finally {
  await browser.close();
}

const summary = summarize(reports);
const result = {
  baseUrl,
  outputDir,
  summary,
  reports,
};

await fs.writeFile(
  path.join(outputDir, "report.json"),
  JSON.stringify(result, null, 2),
  "utf8"
);

console.log(JSON.stringify({ baseUrl, outputDir, summary }, null, 2));

const hasFailures =
  summary.consoleErrorCount > 0 ||
  summary.pageErrorCount > 0 ||
  summary.overflowStateCount > 0 ||
  summary.clippingStateCount > 0 ||
  summary.unnamedInteractiveStateCount > 0 ||
  summary.failedFormValidationStates.length > 0 ||
  summary.failedValidSubmitStates.length > 0 ||
  summary.failedExtendedInputStates.length > 0 ||
  summary.failedLongDialogs.length > 0 ||
  summary.failedColorTokenStates.length > 0 ||
  summary.failedScrollbarStates.length > 0 ||
  summary.failedGlobalScrollbarStates.length > 0 ||
  summary.failedMarkdownStates.length > 0 ||
  summary.failedCarouselStates.length > 0 ||
  summary.failedDisplayDataStates.length > 0 ||
  summary.failedInfiniteListStates.length > 0 ||
  summary.failedToastDesignStates.length > 0 ||
  summary.failedAlertStates.length > 0 ||
  summary.failedNavigationStates.length > 0 ||
  summary.failedLayoutStates.length > 0;

if (hasFailures) {
  process.exitCode = 1;
}
