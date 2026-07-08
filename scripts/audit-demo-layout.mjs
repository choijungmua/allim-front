const expectedLayoutSlots = [
  "app-shell",
  "app-shell-sidebar",
  "app-shell-topbar",
  "app-shell-main",
  "app-shell-bottom-nav",
  "page-header",
  "page-header-title",
  "page-header-actions",
  "action-bar",
  "action-bar-search",
  "action-bar-actions",
  "content-panel",
  "content-panel-content",
];

const longKoreanTitleNeedle = "긴 한국어 공지 제목이 여러 줄로 이어져도";
const longKoreanDescriptionNeedle = "좁은 화면에서도 제목, 설명, 메타 정보";

function hasItems(value) {
  return Array.isArray(value) && value.length > 0;
}

function isBaseLayoutStructurePassed(item) {
  return (
    item.activeTab === "Layout" &&
    !hasItems(item.missingSlots) &&
    item.visibleMainCount === 1 &&
    item.nestedMainCount === 0 &&
    item.appShellMainLandmarkCount === 0 &&
    !hasItems(item.visibleUnlabeledNavigationLandmarks) &&
    !hasItems(item.unlabeledBottomNavLandmarks) &&
    item.appShellContainsMain === true &&
    item.pageHeaderContainsTitle === true &&
    item.pageHeaderContainsActions === true &&
    item.actionBarContainsSearch === true &&
    item.actionBarContainsActions === true &&
    item.contentPanelContainsContent === true
  );
}

export function isLayoutLongKoreanPassed(item) {
  const check = item.longKoreanCheck;

  return (
    check?.present === true &&
    check.titleMatches === true &&
    check.descriptionMatches === true &&
    check.titleVisible === true &&
    check.descriptionVisible === true &&
    check.actionsVisible === true &&
    !hasItems(check.clippedElements) &&
    check.containedElements?.title === true &&
    check.containedElements?.description === true &&
    check.containedElements?.actions === true
  );
}

export function isLayoutDarkModePassed(item) {
  const darkMode = item.darkMode;

  return (
    darkMode?.active === true &&
    darkMode.activeTab === "Layout" &&
    !hasItems(darkMode.missingSlots) &&
    darkMode.appShellContainsMain === true &&
    darkMode.pageHeaderContainsTitle === true &&
    darkMode.actionBarContainsSearch === true &&
    darkMode.contentPanelContainsContent === true &&
    darkMode.colorChanged === true &&
    !hasItems(darkMode.lowContrastSamples) &&
    !hasItems(darkMode.overflowElements) &&
    !hasItems(darkMode.clippingElements)
  );
}

export function isFailedLayoutState(item) {
  return (
    item.name === "layout-components" &&
    (!isBaseLayoutStructurePassed(item) ||
      !isLayoutLongKoreanPassed(item) ||
      !isLayoutDarkModePassed(item))
  );
}

function hasLayoutColorChange(lightState, darkState) {
  return (
    lightState.themeSample.backgroundColor !== darkState.themeSample.backgroundColor ||
    lightState.themeSample.color !== darkState.themeSample.color ||
    lightState.themeSample.titleColor !== darkState.themeSample.titleColor ||
    lightState.themeSample.contentPanelBackground !==
      darkState.themeSample.contentPanelBackground
  );
}

async function collectLayoutComponentState(page, colorScheme) {
  return page.evaluate(
    ({ slots, scheme, titleNeedle, descriptionNeedle }) => {
      const html = document.documentElement;
      const originalDarkClass = html.classList.contains("dark");
      html.classList.toggle("dark", scheme === "dark");

      try {
        const viewportWidth = document.documentElement.clientWidth;
        const viewportHeight = window.innerHeight;
        const layoutRoot =
          document.querySelector("[data-demo-section='layout']") ?? document.body;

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
          text: (element.textContent ?? element.getAttribute("aria-label") ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 90),
        });

        const describeMain = (element) => ({
          tag: element.tagName.toLowerCase(),
          slot: element.getAttribute("data-slot"),
          nestedInMain: Boolean(element.parentElement?.closest("main")),
          text: (element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 90),
        });

        const landmarkName = (element) => {
          const ariaLabel = element.getAttribute("aria-label")?.trim();
          if (ariaLabel) return ariaLabel;

          const ariaLabelledBy = element.getAttribute("aria-labelledby");
          if (!ariaLabelledBy) return "";

          return ariaLabelledBy
            .split(/\s+/)
            .map((id) => document.getElementById(id)?.textContent ?? "")
            .join(" ")
            .trim();
        };

        const describeNavigation = (element) => ({
          tag: element.tagName.toLowerCase(),
          slot: element.getAttribute("data-slot"),
          role: element.getAttribute("role"),
          name: landmarkName(element),
          visible: isVisible(element),
          text: (element.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 90),
        });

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

        const isTransparent = (value) =>
          value === "transparent" || value === "rgba(0, 0, 0, 0)";

        const effectiveBackground = (element) => {
          let current = element;

          while (current) {
            const backgroundColor = window.getComputedStyle(current).backgroundColor;
            if (!isTransparent(backgroundColor)) return backgroundColor;
            current = current.parentElement;
          }

          return window.getComputedStyle(document.body).backgroundColor;
        };

        const parseRgb = (value) => {
          const match = value.match(
            /rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/
          );

          if (!match) return null;

          return [Number(match[1]), Number(match[2]), Number(match[3])];
        };

        const channelLuminance = (channel) => {
          const value = channel / 255;
          return value <= 0.03928
            ? value / 12.92
            : ((value + 0.055) / 1.055) ** 2.4;
        };

        const contrastRatio = (foreground, background) => {
          const foregroundRgb = parseRgb(foreground);
          const backgroundRgb = parseRgb(background);

          if (!foregroundRgb || !backgroundRgb) return 0;

          const foregroundLuminance =
            0.2126 * channelLuminance(foregroundRgb[0]) +
            0.7152 * channelLuminance(foregroundRgb[1]) +
            0.0722 * channelLuminance(foregroundRgb[2]);
          const backgroundLuminance =
            0.2126 * channelLuminance(backgroundRgb[0]) +
            0.7152 * channelLuminance(backgroundRgb[1]) +
            0.0722 * channelLuminance(backgroundRgb[2]);
          const lighter = Math.max(foregroundLuminance, backgroundLuminance);
          const darker = Math.min(foregroundLuminance, backgroundLuminance);

          return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
        };

        const slotCounts = Object.fromEntries(
          slots.map((slot) => [
            slot,
            layoutRoot.querySelectorAll(`[data-slot="${CSS.escape(slot)}"]`).length,
          ])
        );
        const visibleMainElements = Array.from(document.querySelectorAll("main")).filter(
          isVisible
        );
        const appShellMainElements = Array.from(
          layoutRoot.querySelectorAll("[data-slot='app-shell-main']")
        );
        const appShellMainTags = appShellMainElements.map((element) =>
          element.tagName.toLowerCase()
        );
        const navigationLandmarks = Array.from(
          new Set([
            ...layoutRoot.querySelectorAll("nav"),
            ...layoutRoot.querySelectorAll("[role='navigation']"),
          ])
        );
        const visibleNavigationLandmarks = navigationLandmarks
          .filter(isVisible)
          .map(describeNavigation);
        const bottomNavLandmarks = Array.from(
          layoutRoot.querySelectorAll("[data-slot='app-shell-bottom-nav']")
        ).map(describeNavigation);
        const overflowElements = Array.from(layoutRoot.querySelectorAll("*"))
          .filter(isVisible)
          .map((element) => ({ element, rect: element.getBoundingClientRect() }))
          .filter(({ rect }) => rect.left < -2 || rect.right > viewportWidth + 2)
          .filter(({ element }) => !isInsideOverflowContainer(element))
          .slice(0, 20)
          .map(({ element, rect }) => ({
            ...describe(element),
            left: Math.round(rect.left),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
          }));
        const clippingElements = Array.from(
          layoutRoot.querySelectorAll(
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
        const longKoreanRoot = layoutRoot.querySelector(
          "[data-layout-long-korean='page-header']"
        );
        const longKoreanTitle = longKoreanRoot?.querySelector(
          "[data-slot='page-header-title']"
        );
        const longKoreanDescription = longKoreanRoot?.querySelector(
          "[data-slot='page-header-description']"
        );
        const longKoreanActions = longKoreanRoot?.querySelector(
          "[data-slot='page-header-actions']"
        );
        const containedBy = (element, parent) => {
          if (!element || !parent) return false;

          const childRect = element.getBoundingClientRect();
          const parentRect = parent.getBoundingClientRect();

          return (
            childRect.left >= parentRect.left - 1 &&
            childRect.right <= parentRect.right + 1 &&
            childRect.top >= parentRect.top - 1 &&
            childRect.bottom <= parentRect.bottom + 1
          );
        };
        const isClipped = (element) =>
          Boolean(
            element &&
              (element.scrollWidth > element.clientWidth + 2 ||
                element.scrollHeight > element.clientHeight + 2)
          );
        const longKoreanParts = [
          ["title", longKoreanTitle],
          ["description", longKoreanDescription],
          ["actions", longKoreanActions],
        ];
        const clippedLongKoreanParts = longKoreanParts
          .filter(([, element]) => isClipped(element))
          .map(([name]) => name);
        const contrastTargets = [
          {
            name: "page-header-title",
            selector:
              "[data-layout-long-korean='page-header'] [data-slot='page-header-title']",
          },
          {
            name: "page-header-description",
            selector:
              "[data-layout-long-korean='page-header'] [data-slot='page-header-description']",
          },
          { name: "action-bar", selector: "[data-slot='action-bar']" },
          {
            name: "content-panel-content",
            selector: "[data-slot='content-panel-content']",
          },
          { name: "app-shell-main", selector: "[data-slot='app-shell-main']" },
        ];
        const contrastSamples = contrastTargets.map(({ name, selector }) => {
          const element = layoutRoot.querySelector(selector);

          if (!element) {
            return {
              name,
              exists: false,
              visible: false,
              color: "",
              backgroundColor: "",
              contrastRatio: 0,
            };
          }

          const style = window.getComputedStyle(element);
          const backgroundColor = effectiveBackground(element);

          return {
            name,
            exists: true,
            visible: isVisible(element),
            color: style.color,
            backgroundColor,
            contrastRatio: contrastRatio(style.color, backgroundColor),
          };
        });
        const lowContrastSamples = contrastSamples.filter(
          (sample) => sample.exists && sample.visible && sample.contrastRatio < 4.5
        );
        const titleElement =
          longKoreanTitle ?? layoutRoot.querySelector("[data-slot='page-header-title']");
        const contentPanel = layoutRoot.querySelector("[data-slot='content-panel']");
        const rootStyle = window.getComputedStyle(layoutRoot);
        const titleStyle = titleElement ? window.getComputedStyle(titleElement) : null;

        return {
          active: scheme === "dark" ? html.classList.contains("dark") : true,
          activeTab:
            document.querySelector("[role='tab'][aria-selected='true']")?.textContent?.trim() ??
            null,
          slotCounts,
          missingSlots: slots.filter((slot) => slotCounts[slot] < 1),
          visibleMainCount: visibleMainElements.length,
          nestedMainCount: visibleMainElements.filter((element) =>
            element.parentElement?.closest("main")
          ).length,
          landmarkMainElements: visibleMainElements.map(describeMain),
          visibleNavigationLandmarks,
          visibleUnlabeledNavigationLandmarks: visibleNavigationLandmarks.filter(
            (element) => !element.name
          ),
          bottomNavLandmarks,
          unlabeledBottomNavLandmarks: bottomNavLandmarks.filter(
            (element) => !element.name
          ),
          appShellMainTags,
          appShellMainLandmarkCount: appShellMainTags.filter((tag) => tag === "main")
            .length,
          appShellContainsMain: Boolean(
            layoutRoot.querySelector("[data-slot='app-shell'] [data-slot='app-shell-main']")
          ),
          pageHeaderContainsTitle: Boolean(
            layoutRoot.querySelector(
              "[data-slot='page-header'] [data-slot='page-header-title']"
            )
          ),
          pageHeaderContainsActions: Boolean(
            layoutRoot.querySelector(
              "[data-slot='page-header'] [data-slot='page-header-actions']"
            )
          ),
          actionBarContainsSearch: Boolean(
            layoutRoot.querySelector(
              "[data-slot='action-bar'] [data-slot='action-bar-search']"
            )
          ),
          actionBarContainsActions: Boolean(
            layoutRoot.querySelector(
              "[data-slot='action-bar'] [data-slot='action-bar-actions']"
            )
          ),
          contentPanelContainsContent: Boolean(
            layoutRoot.querySelector(
              "[data-slot='content-panel'] [data-slot='content-panel-content']"
            )
          ),
          overflowElements,
          clippingElements,
          contrastSamples,
          lowContrastSamples,
          themeSample: {
            backgroundColor: effectiveBackground(layoutRoot),
            color: rootStyle.color,
            titleColor: titleStyle?.color ?? "",
            contentPanelBackground: contentPanel
              ? effectiveBackground(contentPanel)
              : "",
          },
          longKoreanCheck: {
            present: Boolean(
              longKoreanRoot && longKoreanTitle && longKoreanDescription && longKoreanActions
            ),
            titleMatches: Boolean(
              longKoreanTitle?.textContent?.includes(titleNeedle)
            ),
            descriptionMatches: Boolean(
              longKoreanDescription?.textContent?.includes(descriptionNeedle)
            ),
            titleVisible: Boolean(longKoreanTitle && isVisible(longKoreanTitle)),
            descriptionVisible: Boolean(
              longKoreanDescription && isVisible(longKoreanDescription)
            ),
            actionsVisible: Boolean(longKoreanActions && isVisible(longKoreanActions)),
            clippedElements: clippedLongKoreanParts,
            containedElements: {
              title: containedBy(longKoreanTitle, longKoreanRoot),
              description: containedBy(longKoreanDescription, longKoreanRoot),
              actions: containedBy(longKoreanActions, longKoreanRoot),
            },
          },
        };
      } finally {
        html.classList.toggle("dark", originalDarkClass);
      }
    },
    {
      slots: expectedLayoutSlots,
      scheme: colorScheme,
      titleNeedle: longKoreanTitleNeedle,
      descriptionNeedle: longKoreanDescriptionNeedle,
    }
  );
}

export async function auditLayoutComponents({ page, viewportName, report, clickTab }) {
  await clickTab(page, "Layout");
  await page
    .locator("[data-layout-long-korean='page-header']")
    .scrollIntoViewIfNeeded()
    .catch(() => undefined);
  await page.waitForTimeout(100);

  const layoutComponentState = await collectLayoutComponentState(page, "light");
  const darkLayoutState = await collectLayoutComponentState(page, "dark");

  report.interactions.push({
    viewport: viewportName,
    name: "layout-components",
    ...layoutComponentState,
    darkMode: {
      ...darkLayoutState,
      colorChanged: hasLayoutColorChange(layoutComponentState, darkLayoutState),
    },
  });
}
