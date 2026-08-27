import{test , expect , Page} from "@playwright/test"

test("amazon us" ,async ({page})=>{



    await page.goto("https://www.amazon.in/")
})