from psycopg import Cursor

from app.repositories.analytics_repository import AnalyticsRepository


class AnalyticsService:
    def __init__(self, repository: AnalyticsRepository | None = None) -> None:
        self._repository = repository or AnalyticsRepository()

    def avg_resolution_time_by_type(self, cur: Cursor):
        return self._repository.avg_resolution_time_by_type(cur)

    def employee_productivity(self, cur: Cursor, params: dict):
        return self._repository.employee_productivity(cur, params)

    def mean_handling_time_per_employee(self, cur: Cursor):
        return self._repository.mean_handling_time_per_employee(cur)

    def employee_specialization(self, cur: Cursor):
        return self._repository.employee_specialization(cur)

    def client_satisfaction_per_employee(self, cur: Cursor):
        return self._repository.client_satisfaction_per_employee(cur)

    def bottleneck_detection(self, cur: Cursor):
        return self._repository.bottleneck_detection(cur)

    def ticket_lifecycle_duration(self, cur: Cursor):
        return self._repository.ticket_lifecycle_duration(cur)
