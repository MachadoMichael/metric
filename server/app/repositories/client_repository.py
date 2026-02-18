from typing import Any, Iterable, Mapping
from uuid import UUID

from psycopg import Cursor

from app.repositories.common import fetch_all, fetch_one


class ClientRepository:
    def create_client(self, cur: Cursor, params: Mapping[str, Any]) -> UUID:
        row = fetch_one(cur, "client/create_client.sql", params)
        if row is None:
            raise RuntimeError("Client creation failed")
        return row[0]

    def list_clients(self, cur: Cursor) -> Iterable[Any]:
        return fetch_all(cur, "client/list_clients.sql")

    def get_client(self, cur: Cursor, client_id: UUID) -> Any:
        return fetch_one(cur, "client/get_client.sql", {"client_id": client_id})

    def exists_client(self, cur: Cursor, client_id: UUID) -> bool:
        row = fetch_one(cur, "client/exists_client.sql", {"client_id": client_id})
        return row is not None

    def update_client(self, cur: Cursor, params: Mapping[str, Any]) -> UUID | None:
        row = fetch_one(cur, "client/update_client.sql", params)
        return row[0] if row else None

    def delete_client(self, cur: Cursor, client_id: UUID) -> UUID | None:
        row = fetch_one(cur, "client/delete_client.sql", {"client_id": client_id})
        return row[0] if row else None
