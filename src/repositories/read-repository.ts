export interface ReadRepository<TEntity, TId> {
  findAll(): readonly TEntity[];
  findById(id: TId): TEntity | null;
}
