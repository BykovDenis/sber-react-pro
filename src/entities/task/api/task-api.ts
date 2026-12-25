import type {Task} from 'entities/task';
import {tasksMapping} from 'entities/task/api/mapping/tasks-mapping.ts';
import type {TaskDto} from 'entities/task/model/task-dto.ts';
import {baseTasksApi} from 'shared/api/base-tasks-api.ts';


export const taskApi = baseTasksApi.injectEndpoints({
  endpoints: (build) => ({
    getTasks: build.query<Task[], void>({
      query: () => 'todos',
      transformResponse: (response: TaskDto[]) => tasksMapping(response)
    })
  }),
});


export const { useGetTasksQuery  } = taskApi