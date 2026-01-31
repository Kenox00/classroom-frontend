import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants";

export const dataProvider: DataProvider = {
  getList: async <Tdata extends BaseRecord = BaseRecord>(
    params: GetListParams,
  ): Promise<GetListResponse<Tdata>> => {
    const { resource, pagination, filters, sorters } = params;

    if (resource !== "subjects") {
      return { data: [] as Tdata[], total: 0 };
    }

    // Start with all subjects
    let data = [...MOCK_SUBJECTS] as unknown as Tdata[];

    // Apply filters
    if (filters && Array.isArray(filters)) {
      for (const filter of filters) {
        const { field, operator, value } = filter as {
          field: string;
          operator: string;
          value: any;
        };

        data = data.filter((item: any) => {
          const fieldValue = item?.[field];

          switch (operator) {
            case "eq":
              return fieldValue === value;
            case "ne":
              return fieldValue !== value;
            case "contains":
              if (fieldValue == null) return false;
              return String(fieldValue).toLowerCase().includes(String(value).toLowerCase());
            case "in":
              if (!Array.isArray(value)) return false;
              return value.includes(fieldValue);
            case "gt":
              return fieldValue > value;
            case "gte":
              return fieldValue >= value;
            case "lt":
              return fieldValue < value;
            case "lte":
              return fieldValue <= value;
            default:
              // If operator is unknown, do not filter out the record
              return true;
          }
        });
      }
    }

    // Apply sorters
    if (sorters && Array.isArray(sorters) && sorters.length > 0) {
      data = [...data].sort((a: any, b: any) => {
        for (const sorter of sorters as Array<{ field: string; order: "asc" | "desc" }>) {
          const aValue = a?.[sorter.field];
          const bValue = b?.[sorter.field];

          if (aValue === bValue) continue;

          const orderMultiplier = sorter.order === "desc" ? -1 : 1;

          if (aValue > bValue) return 1 * orderMultiplier;
          if (aValue < bValue) return -1 * orderMultiplier;
        }
        return 0;
      });
    }

    // Total before pagination
    const total = data.length;

    // Apply pagination
    const current = pagination?.currentPage ?? 1;
    const pageSize = pagination?.pageSize ?? (total || 1);
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    const paginatedData = data.slice(start, end);

    return {
      data: paginatedData,
      total,
    };
  },  

  getOne: async () => {throw new Error("Not implemented")},
  create: async () => {throw new Error("Not implemented")},
  update: async () => {throw new Error("Not implemented")},
  deleteOne: async () => {throw new Error("Not implemented")},

  getApiUrl: () => "",
};