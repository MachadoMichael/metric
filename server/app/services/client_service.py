from uuid import UUID

from psycopg import Connection
from psycopg.rows import dict_row

from app.repositories.client_repository import ClientRepository


class ClientService:
    def __init__(self, repository: ClientRepository | None = None) -> None:
        self._repository = repository or ClientRepository()

    def create_client(self, conn: Connection, payload: dict):
        with conn.cursor() as cur:
            return self._repository.create_client(cur, payload)

    def list_clients(self, conn: Connection):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._repository.list_clients(cur)

    def get_client(self, conn: Connection, client_id: UUID):
        with conn.cursor(row_factory=dict_row) as cur:
            return self._repository.get_client(cur, client_id)

    def update_client(self, conn: Connection, client_id: UUID, payload: dict):
        with conn.cursor() as cur:
            params = {"client_id": client_id, **payload}
            return self._repository.update_client(cur, params)

    def delete_client(self, conn: Connection, client_id: UUID):
        with conn.cursor() as cur:
            return self._repository.delete_client(cur, client_id)
