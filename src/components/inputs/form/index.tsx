import {
  Root,
  Field,
  Item,
  Label,
  Control,
  Tip,
  Message,
} from "./compound";
import { Input } from "../input";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { FileUpload } from "../file-upload";
import { RadioGroup } from "../radio-group";
import { Select } from "../select";
import { Slider } from "../slider";
import { Switch } from "../switch";
import { Textarea } from "../textarea";

export const Form = Object.assign(Root, {
  Field,
  Item,
  Label,
  Control,
  Tip,
  Message,
  Input,
  Button,
  Checkbox,
  FileUpload,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
});

export { useFormField } from "./compound";
export * from "./type";
export * from "./variable";
