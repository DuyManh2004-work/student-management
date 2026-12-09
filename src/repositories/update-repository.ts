export interface UpdateRepository<TEntity, TId> {
  update(id: TId, entity: TEntity): TEntity | null;
}
