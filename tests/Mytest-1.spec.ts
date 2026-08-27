import{test , expect , Page} from "@playwright/test"

test("welcome to youtube" ,async ({page})=>{



    await page.goto("https://www.youtube.com/")
})