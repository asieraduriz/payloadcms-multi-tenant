import { getUserTenantIDs } from "@/utilities/getUserTenantIDs";
import { isSuperAdmin } from "../../../access/isSuperAdmin";
import { Access } from "payload";

/**
 * Tenant admins and super admins can will be allowed access
 */
export const superAdminOrTenantAdminAccess: Access = ({ req }) => {
  if (!req.user) {
    return false;
  }
  const adminTenantAccessIDs = getUserTenantIDs(req.user, "tenant-admin");
  console.log("🚀 ~ tenant:", adminTenantAccessIDs, req.data?.tenant);
  const requestedTenant = req?.data?.tenant;

  if (isSuperAdmin(req.user)) {
    return true;
  }

  if (requestedTenant && adminTenantAccessIDs.includes(requestedTenant)) {
    return true;
  }

  return false;
};
