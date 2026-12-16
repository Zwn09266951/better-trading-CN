// Vendor
import {inject as service} from '@ember/service';
import Component from '@glimmer/component';
import {action} from '@ember/object';
import RouterService from '@ember/routing/router-service';

// Types
import Storage from 'better-trading/services/storage';

// Constants
const COLLAPSED_STORAGE_KEY = 'side-panel-collapsed';

export default class Header extends Component {
  @service('router')
  router: RouterService;

  @service('storage')
  storage: Storage;

  get isOnRootRoute() {
    return this.router.currentRouteName === 'root';
  }

  @action
  collapse() {
    this.storage.setLocalValue(COLLAPSED_STORAGE_KEY, 'true');
    document.body.classList.add('bt-is-collapsed');
  }

  @action
  expand() {
    this.storage.deleteLocalValue(COLLAPSED_STORAGE_KEY);
    document.body.classList.remove('bt-is-collapsed');
  }
}
