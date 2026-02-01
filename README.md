### Commands

- For pretty save / sorting classnames -> npm install -D prettier prettier-plugin-tailwindcss
- Create .prettierrc file and add plugin
  {
  "plugins": ["prettier-plugin-tailwindcss"]
  }

- border color will be auto applied based on the text color
- placeholder will be auto applied at 50% opacity based on text color
- auto content array detection array to apply tailwind utilities and themes

- npm install tailwindcss-animate

=============

# To arrange imports in sorted manner

- 1. Install prettier-plugin-organize-imports
- npm install -D prettier prettier-plugin-organize-imports

- 2. Create or update your .prettierrc. At the root of your project (where package.json is), create a .prettierrc file if it doesn’t exist, and add this:

{
"plugins": ["prettier-plugin-organize-imports"],
"importOrderSeparation": true,
"importOrderSortSpecifiers": true
}

- 3. VS Code Settings (make sure this exists). In .vscode/settings.json (create the folder/file if not there):
     {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "editor.codeActionsOnSave": {
     "source.organizeImports": true,
     "source.fixAll": true
     }
     }
