# EstateVista

EstateVista is a student-built real estate portal for browsing properties, saving favourites, and submitting inquiries about individual listings. The project includes a user portal, a separate admin sign-in, and a backend API built with Node.js, Express, and MongoDB.

## Features

- Browse a catalog of sample properties.
- Save properties to your favourites and revisit them later.
- Submit an inquiry about a specific listing.
- Manage listings through the admin portal.
- Use the backend API to create, view, update, and delete listings or to submit and retrieve inquiries.

## Tools and databases

| Technology | Role in EstateVista |
| --- | --- |
| HTML, CSS, and JavaScript | Build the pages, style the property catalog, and handle user interactions. |
| Node.js and Express | Run the server, serve the frontend, and handle API requests. |
| MongoDB | Store user, property, and inquiry records created through the backend. |
| Mongoose | Define the data models and read from or write to MongoDB. |
| `mongodb-memory-server` | Start a temporary MongoDB database for local development. |
| Browser `localStorage` | Save regular user accounts, listings, favourites, and inquiries in the current browser. |
| `bcryptjs` and `dotenv` | Hash and verify backend passwords and load private server settings. |
| npm, VS Code, and GitHub | Install dependencies, edit the project, and host the source code. |

## Run EstateVista as a user

You can try the user portal on your computer without creating a `.env` file or entering admin credentials.

1. Install Node.js and npm.
2. Clone or download this repository. If you downloaded a ZIP file, extract it.
3. Open a terminal in the folder containing `server.js` and install the dependencies:

   ```bash
   npm ci
   ```

4. Start the server:

   ```bash
   node server.js
   ```

   Keep the terminal open while using the app. The first run may take several minutes while MongoDB downloads.

5. Once the terminal says the server is live, open [EstateVista on localhost](http://localhost:5000).
6. Choose the user portal. Register a demo account on your first visit, or sign in with an account you previously created in the same browser.

## Try the demo

Open a property, add it to your favourites, and refresh the page. Your selection stays saved in that browser. You can also submit a sample inquiry about the property.

In the current version, inquiries submitted through the page stay in the browser you used. The project administrator does not receive them. Inquiries submitted through the backend API are stored in MongoDB.

## How EstateVista differs from apps like NoBroker

NoBroker is a marketplace where independent owners, tenants, and buyers can find and contact one another. EstateVista focuses on a single catalog managed by an administrator. A visitor can browse that catalog, shortlist an apartment, and record an inquiry about it.

This narrower scope makes EstateVista suitable for demonstrating how a small real estate team could present its listings. Owner-published listings and direct messaging are outside the current project’s scope.
