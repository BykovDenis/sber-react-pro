import {FilterButton} from 'shared/ui/FilterButton';
import type {Filter} from '../model/filter';
import {memo} from 'react';

const filters: Filter[] = ['all', 'completed', 'incomplete'];

type TasksFiltersProps = {
  activeFilter: Filter,
  onFilterChange: (filter: Filter) => void;
}


export const TasksFilters: React.FunctionComponent<TasksFiltersProps> = memo(function TasksFilters(props: TasksFiltersProps) {
  return (
    <div>
      {filters.map(filter => {
        const onTaskChange = ()=> {
          props.onFilterChange(filter);
        }
        return (
          <FilterButton key={filter} onClick={onTaskChange} isActive={props.activeFilter === filter}>
            {filter}
          </FilterButton>
        );
      })}
    </div>
  )
});
