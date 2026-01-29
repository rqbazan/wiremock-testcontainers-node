import { GenericContainer } from 'testcontainers';
import { StartedWireMockContainer } from './StartedWireMockContainer';

export class WireMockContainer extends GenericContainer {
  constructor() {
    super('wiremock/wiremock');
  }

  withMapping(mapping) {
    super.withCopyFilesToContainer([
      {
        source: mapping,
        target: '/home/wiremock/mappings/hello_world.json',
      },
    ]);
    return this;
  }

  async start() {
    return new StartedWireMockContainer(await super.start());
  }
}
