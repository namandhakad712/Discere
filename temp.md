GOT ERROR


[plugin:vite:import-analysis] Failed to parse source for import analysis because the content contains invalid JS syntax. If you are using JSX, make sure to name the file with the .jsx or .tsx extension.
E:/naman/Documents/Cursor AI/Discere/src/utilities/api.js:319:54
317|  
318|      if (uploadedFiles.length > 0) {
319|          contentsss = [{ text: "Chat history context : 
   |                                                        ^
320|  " + JSON.stringify(history) + `
321|  Latest user input : ${prompt}` }];