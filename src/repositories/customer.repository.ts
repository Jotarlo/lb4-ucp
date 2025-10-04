import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {MysqlDataSource} from '../datasources';
import {Customer, CustomerRelations, Suscription} from '../models';
import {SuscriptionRepository} from './suscription.repository';

export class CustomerRepository extends DefaultCrudRepository<
  Customer,
  typeof Customer.prototype.id,
  CustomerRelations
> {

  public readonly suscriptions: HasManyRepositoryFactory<Suscription, typeof Customer.prototype.id>;

  constructor(
    @inject('datasources.Mysql') dataSource: MysqlDataSource, @repository.getter('SuscriptionRepository') protected suscriptionRepositoryGetter: Getter<SuscriptionRepository>,
  ) {
    super(Customer, dataSource);
    this.suscriptions = this.createHasManyRepositoryFactoryFor('suscriptions', suscriptionRepositoryGetter,);
    this.registerInclusionResolver('suscriptions', this.suscriptions.inclusionResolver);
  }
}
