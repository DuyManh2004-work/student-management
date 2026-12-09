export interface DeleteRepository<TEntity, TId> {
  delete(id: TId): TEntity | null;
}
