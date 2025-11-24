# Video Editor Express

## Project Description

Video Editor Express is a backend application for managing and processing video content. It provides functionalities for user authentication, video uploads, and various video manipulation tasks such as audio extraction and resizing. The application is built with Node.js and Express.

## Setup and Installation

To set up the project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Matviidev/ExpressVideoEditor
    cd video-editor-express
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the application:**
    *   **Development mode (using nodemon):**
        ```bash
        npm start
        ```
    *   **Cluster mode (using nodemon):**
        ```bash
        npm run cluster
        ```

## API Routes

The following API endpoints are available:

| Method  | Endpoint                      | Description                          |
| :------ | :---------------------------- | :----------------------------------- |
| `POST`  | `/api/login`                  | Authenticates a user and logs them in|
| `DELETE`| `/api/logout`                 | Logs out the current user            |
| `GET`   | `/api/user`                   | Retrieves information about the user |
| `PUT`   | `/api/user`                   | Updates user information             |
| `GET`   | `/api/videos`                 | Fetches a list of available videos   |
| `POST`  | `/api/upload-video`           | Uploads a new video file to the server|
| `PATCH` | `/api/video/extract-audio`    | Extracts audio track from a specified video|
| `PUT`   | `/api/video/resize`           | Resizes a video to new dimensions    |
| `GET`   | `/get-video-asset`            | Serves a video asset file            |
