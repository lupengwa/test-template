# Web Starter Project - Data Directory Configuration

The CSV data files for this project are stored in:

**Windows:** `C:\Users\steve\AppData\Local\web-starter-project\data\`

This directory is mounted as `/data` inside the Docker container.

## Why External Storage?

The data directory is stored outside the project for several reasons:
- **Portability**: Easily backup or move your data independently of the project
- **Version Control**: Data files won't be accidentally committed to git
- **Multiple Instances**: Run multiple project instances with different datasets
- **Data Persistence**: Data survives project directory deletion or relocation

## Changing the Data Location

To use a different data directory:

1. Edit `docker-compose.yml` or `docker-compose.dev.yml`
2. Update the volume mount path on the left side of the colon:
   ```yaml
   volumes:
     - YOUR_CUSTOM_PATH:/data
   ```
3. Restart the containers with `docker compose up --build`

## Example Custom Locations

```yaml
# Store in Documents folder
- C:/Users/steve/Documents/web-starter-data:/data

# Store on external drive
- D:/ProjectData/web-starter:/data

# Use a named Docker volume (managed by Docker)
volumes:
  - web_starter_data:/data
```
