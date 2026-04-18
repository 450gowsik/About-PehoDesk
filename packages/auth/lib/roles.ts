export const ROLES = {
	SUPER_ADMIN: "super_admin",
	OPERATIONS_MANAGER: "operations_manager",
	WAREHOUSE_STAFF: "warehouse_staff",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
