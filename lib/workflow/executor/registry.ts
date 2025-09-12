import { TaskType } from "@/types/task";
import { LaunchBrowserExecutor } from "./LaunchBrowserExecutor";
import { PageToHtmlExecutor } from "./PageToHtmlExecutor";
import { WorkflowTask } from "@/types/workflow";
import { ExecutionEnvironment } from "@/types/executor";
import { ExtractTextFromElementExecutor } from "./ExtractTextFromElementExecutor";

type ExecutorFn<T extends WorkflowTask> = (environment: ExecutionEnvironment<T>) => Promise<boolean>

type RegisterType = {
  [K in TaskType]: ExecutorFn<WorkflowTask & {type:K}>;
};
export const ExecuteRegistry: RegisterType = {
  LAUNCH_BROWSER: LaunchBrowserExecutor,
  PAGE_TO_HTML: PageToHtmlExecutor,
  EXTRACT_TEXT_FROM_ELEMENT: ExtractTextFromElementExecutor,
  FILL_INPUT : () => Promise.resolve(true),
  CLICK_ON_ELEMENT : () => Promise.resolve(true),
  WAIT_FOR_ELEMENT: () => Promise.resolve(true),
  DELIVER_VIA_WEBHOOK : () => Promise.resolve(true),
  EXTRACT_DATA_WITH_AI : () => Promise.resolve(true),
  READ_PROPERTY_FROM_JSON : () => Promise.resolve(true),
  ADD_PROPERTY_TO_JSON : () => Promise.resolve(true),
  NAVIGATE_URL: () => Promise.resolve(true),
  SCROLL_TO_ELEMENT : () => Promise.resolve(true),
};
