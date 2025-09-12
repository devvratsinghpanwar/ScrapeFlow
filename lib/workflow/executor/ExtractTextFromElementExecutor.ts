import { ExecutionEnvironment } from "@/types/executor";
import { ExtractTextFromElementTask } from "../task/ExtractTextFromElement";
import * as cheerio from "cheerio"


export async function ExtractTextFromElementExecutor(
  environment: ExecutionEnvironment<typeof ExtractTextFromElementTask>
): Promise<boolean> {
  try {
    const selector = environment.getInput("Selector");
    if (!selector) {
      return false;
    }
    console.log("inside the ExtractTextFromElement executor and :", selector);
    const html = environment.getInput("Html");
    if(!html){
        return false;
    }

    const $ = cheerio.load(selector)
    const element = $(selector)

    if(!element){
        console.error("element not found");
        return false;
    }

    const extractedText = $.text(element);
    if(!extractedText){
        console.error("no text is found");
        return false;
    }
    environment.setOutput("Extracted text", extractedText)
    return true;
  } catch (error: any) {
    //environment.log.error(error.message)
    return false;
  }
}
