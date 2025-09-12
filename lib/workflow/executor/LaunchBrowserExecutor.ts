import { waitFor } from "@/lib/helper/waitFor"
import { ExecutionEnvironment } from "@/types/executor"
import puppeteer from "puppeteer"
import { LaunchBrowserTask } from "../task/LaunchBrowser"

export async function LaunchBrowserExecutor(
   environment: ExecutionEnvironment<typeof LaunchBrowserTask>
): Promise<boolean> {
   try {
      const websiteUrl = environment.getInput("Website URL")
      const browser = await puppeteer.launch({
         headless: false
      })
      //environment.log.info("Browser launched")
      environment.setBrowser(browser);
      const page = await browser.newPage();
      console.log("inside launch broswer and url is: ",websiteUrl)
      await page.goto(websiteUrl);
      environment.setPage(page)
      //environment.log.info(`Opened page at ${websiteUrl}`)
      return true
   } catch (error: any) {
      //environment.log.error(error.message)
      return false
   }
}