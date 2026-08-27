import{test , expect , Page} from "@playwright/test"

test("login github" ,async ({page})=>{



    await page.goto("https://github.com/")
})