# Get Started
- Install dependencies
    ```bash
      npm install
    ```
- Start database
    ```bash
    cd logic/database
    docker rm -f some-titanic-db
    docker build -t titanic .
    docker run --detach -p 3307:3306 --name some-titanic-db  --env MARIADB_ROOT_PASSWORD=1234  titanic
  ```
    - If already made
      ```bash
         docker start some-titanic-db
      ```
- Start server
    ```bash
        npm start
    ```