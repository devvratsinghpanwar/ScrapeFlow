import { TaskType } from "@/types/task";
import { LaunchBrowserTask } from "./LaunchBrowser";
import { WorkflowTask } from "@/types/workflow";
import { PageToHtmlTask } from "./PageToHtml";
import { ExtractTextFromElementTask } from "./ExtractTextFromElement";

type Registry = {
  [K in TaskType]: WorkflowTask & { type: K };
};
export const TaskRegistry: Registry = {
  LAUNCH_BROWSER: LaunchBrowserTask,
  PAGE_TO_HTML: PageToHtmlTask,
  EXTRACT_TEXT_FROM_ELEMENT: ExtractTextFromElementTask,
  // FILL_INPUT = "FILL_INPUT",
  // CLICK_ON_ELEMENT = "CLICK_ON_ELEMENT",
  // WAIT_FOR_ELEMENT = "WAIT_FOR_ELEMENT",
  // DELIVER_VIA_WEBHOOK = "DELIVER_VIA_WEBHOOK",
  // EXTRACT_DATA_WITH_AI = "EXTRACT_DATA_WITH_AI",
  // READ_PROPERTY_FROM_JSON = "READ_PROPERTY_FROM_JSON",
  // ADD_PROPERTY_TO_JSON = "ADD_PROPERTY_TO_JSON",
  // NAVIGATE_URL = "NAVIGATE_URL",
  // SCROLL_TO_ELEMENT = "SCROLL_TO_ELEMENT",
};
