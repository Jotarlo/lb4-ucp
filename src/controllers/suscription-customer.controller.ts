import {
  repository,
} from '@loopback/repository';
import {
  param,
  get,
  getModelSchemaRef,
} from '@loopback/rest';
import {
  Suscription,
  Customer,
} from '../models';
import {SuscriptionRepository} from '../repositories';

export class SuscriptionCustomerController {
  constructor(
    @repository(SuscriptionRepository)
    public suscriptionRepository: SuscriptionRepository,
  ) { }

  @get('/suscriptions/{id}/customer', {
    responses: {
      '200': {
        description: 'Customer belonging to Suscription',
        content: {
          'application/json': {
            schema: getModelSchemaRef(Customer),
          },
        },
      },
    },
  })
  async getCustomer(
    @param.path.number('id') id: typeof Suscription.prototype.id,
  ): Promise<Customer> {
    return this.suscriptionRepository.customer(id);
  }
}
