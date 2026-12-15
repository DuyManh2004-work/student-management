export interface CrudRepository<TEntity, TCreateInput, TUpdateInput, TId = string> {
  findAll(): Promise<TEntity[]>;
  findById(id: TId): Promise<TEntity | null>;
  create(input: TCreateInput): Promise<TEntity>;
  update(id: TId, input: TUpdateInput): Promise<TEntity>;
  delete(id: TId): Promise<void>;
}
