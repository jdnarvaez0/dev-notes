Usuario: go_postgres
contraseña: Go.0840
nameDB: go_microblog

##### Comando para conectarse a la DB
```shell
sudo -u postgres psql #super usuario
psql -h localhost -p 5432 -U go_postgres -d go_microblog

```