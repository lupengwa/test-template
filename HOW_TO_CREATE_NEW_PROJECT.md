# How to Create a New Project (`abc`) from `web-starter-project`

To create a new project named `abc` using this project as a template, follow these steps:

## 1. Copy the Project
Copy the entire `web-starter-project` folder and rename the copy to `abc`.

## 2. Update Configuration Files
You need to update a few files in the new `abc` folder to reflect the new project name and ensure it uses its own data storage.

### A. `frontend/package.json`
Update the package name to avoid confusion.
```json
{
  "name": "abc-frontend",
  ...
}
```

### B. `docker-compose.yml` & `docker-compose.dev.yml`
**Crucial:** Update the volume mapping to prevent the new project from overwriting the starter project's data. Change the path on the host (left side of the colon).

Find this section in both files:
```yaml
    volumes:
      # CSV data stored outside project for portability
      - C:/Users/steve/AppData/Local/web-starter-project/data:/data
```

Change it to:
```yaml
    volumes:
      # CSV data stored outside project for portability
      - C:/Users/steve/AppData/Local/abc/data:/data
```

## 3. Update Documentation (Optional)
- **`README.md`**: Update the title and description.
- **`DATA_STORAGE.md`**: Update the path references to match your new location.

## 4. Start the New Project
Open a terminal in your new `abc` folder and run:
```powershell
docker compose up --build
```

This will start your new project with its own isolated data storage and configuration.
