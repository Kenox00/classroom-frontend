import { BaseRecord, DataProvider, GetListParams, GetListResponse } from "@refinedev/core";
import { MOCK_SUBJECTS } from "@/constants";

export const dataProvider: DataProvider = {
  getList: async <Tdata extends BaseRecord = BaseRecord> ({resource}: GetListParams): Promise<GetListResponse<Tdata>> => {

    if(resource !== "subjects") return {data: [] as Tdata[], total: 0};

    return {
      data: MOCK_SUBJECTS as unknown as Tdata[],
      total: MOCK_SUBJECTS.length
    }
  },  

  getOne: async () => {throw new Error("Not implemented")},
  create: async () => {throw new Error("Not implemented")},
  update: async () => {throw new Error("Not implemented")},
  deleteOne: async () => {throw new Error("Not implemented")},

  getApiUrl: () => "",
};