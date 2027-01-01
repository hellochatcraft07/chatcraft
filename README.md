# ChatCraft website

*Smarter Conversations. Better Customer Experiences.*

A static, responsive website built with HTML, CSS and vanilla JavaScript. No build step and nothing to install.

## Files

```
chatcraft/
├── index.html        Page content (edit your text here)
├── css/styles.css    Design (colors are at the top, under "Design tokens")
├── js/main.js        Menu, example conversations, inquiry form
├── assets/
│   ├── favicon.svg
│   ├── social-preview.png   Image shown when the link is shared
│   └── fonts/               Self-hosted fonts and their licenses
├── .nojekyll         Tells GitHub Pages to publish files as they are
└── README.md
```

## Before you publish

1. **Email address.** `hello.chatcraft@gmail.com` is a placeholder. Create that account, or use one you already own. If you publish an address you don't control, inquiries could reach a stranger. Change it in `index.html` (it appears in the Contact section, both as the link and its text). The form reads it from the link.
2. **Social preview links.** In `index.html`, replace `YOUR-USERNAME` with your GitHub username (and `chatcraft` if you name the repository differently).
3. **Read your promises.** "Services", "How It Works" and "How we like to work" describe what you offer. Edit anything you won't actually do.
4. **Privacy.** If you add a chatbot or form service, visitor information goes to that company. Add a short privacy notice that says so.

## Run it in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Unzip the project. In VS Code choose **File > Open Folder** and select `chatcraft`.
3. Open **Extensions** (Ctrl+Shift+X, or Cmd+Shift+X on Mac), search for **Live Server** (by Ritwick Dey) and install it.
4. Right-click `index.html` and choose **Open with Live Server**. The page reloads each time you save.

Without VS Code extensions, run `python -m http.server 8000` in this folder (use `python3` on Mac or Linux) and open http://localhost:8000. Double-clicking `index.html` also works for a quick look.

### Test checklist

- Every navigation link and button scrolls to the right section.
- The five business tabs change the example conversation.
- Submitting an empty form shows error messages.
- A completed form opens an email draft (needs an email app set up on the device).
- In the browser press F12, then turn on the device toolbar (Ctrl+Shift+M) to check phone and tablet widths. Check on a real phone too.
- Use only the Tab key to move through the page.

## Put it on GitHub

1. Create a free account at https://github.com.
2. Click **+** (top right) > **New repository**. Name it `chatcraft`, choose **Public**, leave "Add a README" off, and click **Create repository**.

### Option A: upload in the browser (easiest)

1. On the empty repository page, click **uploading an existing file**.
2. Open your `chatcraft` folder, select **everything inside it** and drag it into the page. `index.html` must be at the top level of the repository, not inside another folder.
3. Click **Commit changes**.

`.nojekyll` is a hidden file and may not be selected. This site works without it.

### Option B: use Git in the VS Code terminal

Install [Git](https://git-scm.com/downloads), then open **Terminal > New Terminal** and run (replace the capitalised parts):

```bash
git config --global user.name "YOUR NAME"
git config --global user.email "YOUR-EMAIL"
git init
git add .
git commit -m "Add ChatCraft website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/chatcraft.git
git push -u origin main
```

Sign in when Git asks. Your commit email is visible in a public repository; GitHub's email settings offer a private "noreply" address you can use instead.

## Publish with GitHub Pages

1. In the repository, open **Settings**.
2. In the sidebar, click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose branch **main** and folder **/ (root)**, then click **Save**.
5. Wait a few minutes and refresh. Your address will be `https://YOUR-USERNAME.github.io/chatcraft/`.

To update the site later, upload the changed files again, or run:

```bash
git add .
git commit -m "Describe your change"
git push
```

**If something is wrong:** a 404 usually means `index.html` is not at the top level, or the first build hasn't finished. Missing styles usually mean the `css` folder wasn't uploaded, or a file name's capital letters don't match.

### A limit to know about

GitHub says Pages is not meant to be free hosting for running an online business, an e-commerce site, or a site primarily for commercial transactions
([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)).
A portfolio is a normal use. A page that sells your services is closer to the line. If ChatCraft starts bringing in clients, consider moving to a host whose terms clearly allow business sites. These files will work on any static host. Check its current terms first.

## Adding a chatbot

No chatbot is connected yet. The chat window near the top is a scripted illustration.

1. Get your snippet:
   - **Tidio:** Settings > Live Chat > Installation > Manual install, then copy the code.
   - **Chatbase:** open your agent's deploy settings, choose the website chat widget, and copy the embed script.
2. In `index.html`, find the `CHATBOT EMBED` comment near the bottom and paste the snippet below it, above `</body>`.
3. Save, publish, and test on a computer and a phone.

Use only one chat widget. Menus in these tools change, so follow their current help pages if the labels differ. The snippet's ID is meant to be public, but never paste a secret API key into these files.

For client websites, use the client's own Tidio or Chatbase account (or a separate agent for each), and get permission before editing their site.

## Making the contact form send messages

The form currently prepares an email in the visitor's own email app. It does **not** send or store anything. To receive submissions directly, use a form service such as Formspree or Web3Forms:

1. Create an account and get your form endpoint.
2. In `js/main.js`, replace the `window.location.href = ...` line with a `fetch()` request to that endpoint, following the service's instructions.
3. Update the button text and form notes in `index.html` so they describe what really happens.
4. Show a success message only after the service confirms it, and test it.

## Font licenses

Bricolage Grotesque and Figtree are used under the SIL Open Font License. The license files are in `assets/fonts/`.
