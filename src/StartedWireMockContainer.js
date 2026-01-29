import { AbstractStartedContainer } from 'testcontainers';

export class StartedWireMockContainer extends AbstractStartedContainer {
  withMapping(mapping) {
    super.copyFilesToContainer([
      {
        source: mapping,
        target: '/home/wiremock/mappings/hello_world.json',
      },
    ]);
    return this;
  }
}
