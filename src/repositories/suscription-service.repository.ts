import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import {SuscriptionService, SuscriptionServiceRelations} from '../models';

export class SuscriptionServiceRepository extends DefaultCrudRepository<
  SuscriptionService,
  typeof SuscriptionService.prototype.id,
  SuscriptionServiceRelations
> {
  constructor(
    @inject('datasources.Mysql') dataSource: MysqlDataSource,
  ) {
    super(SuscriptionService, dataSource);
  }
}
