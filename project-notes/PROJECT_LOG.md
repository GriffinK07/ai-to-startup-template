# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

- **Team name:** Team Griffin
- **Startup name:** Goodneighbor
- **Live site link:**

---

## Work sessions

Copy this block for each session.

### Session — November 25, 2026 — Driver: Griffin

- **Goal:** Create first rendition for site
- **Key prompts we gave Copilot:**
  1. create me a website with the idea simmilar to uber eats, I want the site to always open up as if it is for the customer with a small option in the notes at the bottom that gives access to the portion of the website dedicated to drivers(contractors), the main idea is that contractors can get one time contracts to do general contracting jobs such as snow removal, interloc, landscaping, sod, property maintenance, etc. the websites job is to set the consumer up to be able to put out a request for a job, for example if I need someone to coem sshovel my snow after a storm I would put out a request simmilar to ordering an uber, where a contrator in the area can take it and come do the job for me, create me a base website and we will go from there
  2. add a tree trimming option, also take out demo prices,
- **What worked:** Site was created, good base
- **What broke, and how we fixed it:** Some options were unrealistic also pricing was starnge, it was able to quickly fix with small prompts to knitpick
- **Committed?** Yes — commit message: "first renition, basic framework is in place"

### Session — November 25, 2026 — Driver: Griffin

- **Goal:** Clean up the site, make sure everything needed fo the consumer is available
- **Key prompts we gave Copilot:**
  1. make the completed projects a different page of the website, that you are directed to when you hit the button at the top of the sight, extrapolate on my suggestions and add a sort of "photo slide" that shows completed pservices the site would providerojects in
  2. take out the green completed projects button in the corner and swap it with a mock login button where you would put your account information in
- **What worked:** Making new pages to the website to declutter the main page
- **What broke, and how we fixed it:** The AI was editing things in the wrong places, for example aditing the project log instead of the webiste, I told the AI to go back and undoo all changes it has made to the project log, and resent prompts with further specification
- **Committed?** Yes — commit message: "Cleaned up small issues, added completed projects page and log in option"

### Session — November 26, 2026 — Driver: Griffin

- **Goal:** Fix the contractor page layout and sign-up flow
- **Key prompts we gave Copilot:**
  1. Center the contractor Get Started section and open account setup in a popup when its button is clicked.
  2. Restore the earlier contractor page after an overloaded prompt affected other parts of the website.
- **What worked:** Giving smaller, more specific prompts made it easier to fix one part of the contractor page at a time and check each change.
- **What broke, and how we fixed it:** Overloaded prompts caused changes to break other parts of the website. We restored the previous working version and split the work into smaller, more specific tasks.
- **Committed?** Yes — commit message: "Centered contractor Get Started section and added account setup popup"

### Session — November 27, 2026 — Driver: Griffin

- **Goal:** Update the contractor page and project log
- **Key prompts we gave Copilot:**
  1. Beside the “Good work is right around the corner” section on the contractor page, put a stock example picture of someone doing work similar to what the site offers.
  2. Make the picture smaller and put it on the right of the large text box how it was originally.
  3. Get rid of the example picture.
- **What worked:** The contractor page was returned to its original text-only layout, and four more examples of faked or skipped features were added to the project log.
- **What broke, and how we fixed it:** The example photo changed the contractor hero layout. After adjusting its size and position, we removed it and restored the original full-width text layout.
- **Committed?** yes - commit message: "overall cleanup, added example photos for contractors"

---

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|---|---|---|---|
| November 25, 2026 | Displayed prices were not needed or accurate | Removed the displayed prices because they were not needed for the site's core function | The faulty prices were removed |
| November 26, 2026 | Adding too many changes in one prompt broke the site | Restored the previous working version | Split the request into smaller, more specific tasks |

## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |
|---|---|---|
| Skipped actually sending a message to local contractors | A real company would need to contact contractors for the site to function | Inexpensive and easy; contractors could receive requests through email or an app |
| Customer login and contractor account setup | A real company would need secure accounts so customers and contractors can manage their profiles | Moderate; it would require secure authentication and account management |
| Saving customer details and job requests in a database | A real company would need to store and retrieve user profiles, requests, and job history | Moderate to expensive; it would require a reliable database and ongoing maintenance |
| Real job listings and job acceptance | A real company would need contractors to see current requests and confirm actual work, rather than interact with sample listings | Moderate; it would require a live system that updates and tracks jobs |
| Secure payments to contractors | A real company would need to collect customer payments and pay contractors after completed work | Moderate to expensive; it would require a payment provider, transaction controls, and support for payment disputes |

## Reflection (fill in at the end)

1. What surprised you most about building software with AI?

   I was very surprised at how much AI helps with building software, I had no prior coding experience and I found I was able to fairly successfully create a website that could be used in the real world. It takes a good amount of time to understand how to use AI to your advantage and how it works but I found I was able to work my way around most problems that came up without too much difficulty, overall I think AI is extremely useful for building software.

2. Which parts were easy, and which were hard? Why do you think that is?

   I found getting the website going originally was easy, and changing small things didnt give me too much trouble, but sometimes the ai would get stuck on smal details and I had a hard time figuring out why certain aspects seemed to confuse the AI, I think I was giving the AI too much in single messages, which would lead the AI to confuse certain words that I use leading it to not carry out my intended task. I think in the future when giving AI tasks I need to make sure I am speaking very plainly and giving clear, concise instructions so the AI isn’t mislead by any small parts of my prompts

3. If a competitor had the same AI tool, how long would it take them to copy your site?

   I feel if a competitor had the same AI tool a competitor could copy my site within a couple of hours, my site doesn't draw as much value from the actual depth and complexity of the site, but more so from the service it provides, while a competitor could surely do the same thing I did and create a very similar site, the competitor wouldn't be able to copy the network I would have established which I went over in depth in the business case
