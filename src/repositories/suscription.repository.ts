import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, BelongsToAccessor, HasManyThroughRepositoryFactory} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import {Suscription, SuscriptionRelations, Customer, Service, SuscriptionService} from '../models';
import {CustomerRepository} from './customer.repository';
import {SuscriptionServiceRepository} from './suscription-service.repository';
import {ServiceRepository} from './service.repository';

export class SuscriptionRepository extends DefaultCrudRepository<
  Suscription,
  typeof Suscription.prototype.id,
  SuscriptionRelations
> {

  public readonly customer: BelongsToAccessor<Customer, typeof Suscription.prototype.id>;

  public readonly services: HasManyThroughRepositoryFactory<Service, typeof Service.prototype.id,
          SuscriptionService,
          typeof Suscription.prototype.id
        >;

  constructor(
    @inject('datasources.Mysql') dataSource: MysqlDataSource, @repository.getter('CustomerRepository') protected customerRepositoryGetter: Getter<CustomerRepository>, @repository.getter('SuscriptionServiceRepository') protected suscriptionServiceRepositoryGetter: Getter<SuscriptionServiceRepository>, @repository.getter('ServiceRepository') protected serviceRepositoryGetter: Getter<ServiceRepository>,
  ) {
    super(Suscription, dataSource);
    this.services = this.createHasManyThroughRepositoryFactoryFor('services', serviceRepositoryGetter, suscriptionServiceRepositoryGetter,);
    this.registerInclusionResolver('services', this.services.inclusionResolver);
    this.customer = this.createBelongsToAccessorFor('customer', customerRepositoryGetter,);
    this.registerInclusionResolver('customer', this.customer.inclusionResolver);
  }
}
