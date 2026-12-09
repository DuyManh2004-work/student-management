export interface CreateRepository<TEntity> {
  create(entity: TEntity): TEntity;
}
