# Get Started
- Install dependencies
    ```bash
      npm install
    ```
- Start database
  ```bash
    docker build -t titanic .
  ```
  ```bash
    docker run --detach -p 3306:3306 --name some-titanic-db  --env MARIADB_ROOT_PASSWORD=1234  titanic
  ```
    - If needed
      ```bash
         docker start some-titanic-db
      ```