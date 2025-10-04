import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyThroughRepositoryFactory} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import {Service, ServiceRelations, Suscription, SuscriptionService} from '../models';
import {SuscriptionServiceRepository} from './suscription-service.repository';
import {SuscriptionRepository} from './suscription.repository';

export class ServiceRepository extends DefaultCrudRepository<
  Service,
  typeof Service.prototype.id,
  ServiceRelations
> {

  public readonly suscriptions: HasManyThroughRepositoryFactory<Suscription, typeof Suscription.prototype.id,
          SuscriptionService,
          typeof Service.prototype.id
        >;

  constructor(
    @inject('datasources.Mysql') dataSource: MysqlDataSource, @repository.getter('SuscriptionServiceRepository') protected suscriptionServiceRepositoryGetter: Getter<SuscriptionServiceRepository>, @repository.getter('SuscriptionRepository') protected suscriptionRepositoryGetter: Getter<SuscriptionRepository>,
  ) {
    super(Service, dataSource);
    this.suscriptions = this.createHasManyThroughRepositoryFactoryFor('suscriptions', suscriptionRepositoryGetter, suscriptionServiceRepositoryGetter,);
    this.registerInclusionResolver('suscriptions', this.suscriptions.inclusionResolver);
  }
}
