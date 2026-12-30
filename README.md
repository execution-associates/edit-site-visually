# Edit Site Visually

Give your site administrators an edit mode on the page they already know. Click a headline to rewrite it, drag a section higher, or change the size and color of a single word you've marked as editable. For help with the wording, select the text and ask your AI for a suggestion. Review the draft before anyone sees the change.

![An Oak and Bay practice page with its headline selected and controls for font size, width, alignment, colors and AI suggestions](demo/editor.png)

## Give this to your coding agent

Open your website project in a coding assistant with access to the source. Paste this prompt.

> Use https://github.com/execution-associates/edit-site-visually and read edit-site-visually/SKILL.md. Add a private visual editor to my website, starting with the homepage. Reuse our existing login and design. Let admins click to edit text, resize and recolor elements, and move sections. Keep forms, links and booking behavior working. Use our existing AI connection if available. Save edits as private drafts with undo and an explicit publish action. Show me a working preview and test access permissions, mobile layout and rollback before we go live. Ask me before deploying.

The skill guides an agent through adapting your site. It includes a small JavaScript editor and validation helpers. Your application supplies authentication, draft storage and publishing. You can use the editor without a model or API key.

## Try it locally

With Node.js installed, run `npm run demo` from the repository and open the local link it prints. The practice page runs on your computer without installing dependencies. Click **Oak & Bay**, type a new name and press Enter. Drag the side handle to change the width, then try **Undo**. The demo uses a fixed purple suggestion to show the review step. Reload to reset.

## Add it to a real site

1. Give the agent the [skill folder](https://github.com/execution-associates/edit-site-visually/tree/main/edit-site-visually) or copy that folder into the skills directory your assistant uses. Keep the assets and references together.
2. Follow the [adapter guide](edit-site-visually/references/adapter.md) to define editable fields, styles and section order. Use the existing framework's state for a React site or mount the included editor in a trusted preview.
3. Enforce page permissions and validate drafts on the server. Keep the editor and its markers out of the public page. The demo's edit flag only enables its practice UI.
4. Check that another editor's newer draft survives a stale save. Test mobile layout, protected fields, public forms and restoring the last published revision.

For development, run `npm test` for the model checks. For the browser test, install the pinned dev dependency with `npm ci`, set `CHROME_PATH` to your Chrome executable and run `npm run test:browser`.

## License

Released by [Execution Associates](https://www.execution.associates/) under the [Apache License 2.0](LICENSE). You can use it in commercial projects, modify it and distribute it under the license terms.
