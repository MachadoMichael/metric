from typing import Any, Mapping

from psycopg import Cursor

from app.repositories.common import fetch_all


class AnalyticsRepository:
    def avg_resolution_time_by_type(self, cur: Cursor):
        return fetch_all(cur, "analytics/avg_resolution_time_by_type.sql")

    def employee_productivity(self, cur: Cursor, params: Mapping[str, Any]):
        return fetch_all(cur, "analytics/employee_productivity.sql", params)

    def mean_handling_time_per_employee(self, cur: Cursor):
        return fetch_all(cur, "analytics/mean_handling_time_per_employee.sql")

    def employee_specialization(self, cur: Cursor):
        return fetch_all(cur, "analytics/employee_specialization.sql")

    def client_satisfaction_per_employee(self, cur: Cursor):
        return fetch_all(cur, "analytics/client_satisfaction_per_employee.sql")

    def bottleneck_detection(self, cur: Cursor):
        return fetch_all(cur, "analytics/bottleneck_detection.sql")

    def ticket_lifecycle_duration(self, cur: Cursor):
        return fetch_all(cur, "analytics/ticket_lifecycle_duration.sql")
