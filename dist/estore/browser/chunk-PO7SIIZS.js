import {
  CartStoreItem,
  CategoriesStoreItem,
  CategoryService,
  FaIconComponent,
  FontAwesomeModule,
  ProductsService,
  ProductsStoreItem,
  UserService,
  faChevronDown,
  faSearch,
  faShoppingCart,
  faUserCircle,
  toSignal
} from "./chunk-DNL4WUT2.js";
import {
  CommonModule,
  Component,
  NavigationEnd,
  NgIf,
  Router,
  RouterLink,
  RouterOutlet,
  effect,
  filter,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-AI7A76TW.js";

// src/app/components/home/header/header.component.ts
function HeaderComponent_Conditional_6_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const category_r2 = ctx.$implicit;
    \u0275\u0275property("value", category_r2.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(category_r2.category);
  }
}
function HeaderComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "select", 15, 0);
    \u0275\u0275repeaterCreate(3, HeaderComponent_Conditional_6_For_4_Template, 2, 2, "option", 16, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 17, 1);
    \u0275\u0275elementStart(7, "button", 18);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_6_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const categoryOptions_r3 = \u0275\u0275reference(2);
      const keyword_r4 = \u0275\u0275reference(6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.onClickSearch(keyword_r4.value, categoryOptions_r3.value));
    });
    \u0275\u0275element(8, "fa-icon", 19);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r4.categoryStore.topLevelCategories());
    \u0275\u0275advance(5);
    \u0275\u0275property("icon", ctx_r4.faSearch);
  }
}
function HeaderComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275element(1, "fa-icon", 14);
    \u0275\u0275elementStart(2, "a", 20);
    \u0275\u0275text(3, "Sign in / Join");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("icon", ctx_r4.faUserCircle);
  }
}
function HeaderComponent_Conditional_9_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "span", 26);
    \u0275\u0275text(2, "\u23F3");
    \u0275\u0275elementEnd();
    \u0275\u0275elementContainerEnd();
  }
}
function HeaderComponent_Conditional_9_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" Hi ", ctx_r4.userName(), " ");
  }
}
function HeaderComponent_Conditional_9_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25)(1, "ul", 27)(2, "li", 28);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_9_Conditional_7_Template_li_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.pastOrders());
    });
    \u0275\u0275text(3, " Past Orders ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "li", 28);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_9_Conditional_7_Template_li_click_4_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r4 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r4.logout());
    });
    \u0275\u0275text(5, " Logout ");
    \u0275\u0275elementEnd()()();
  }
}
function HeaderComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 21);
    \u0275\u0275listener("click", function HeaderComponent_Conditional_9_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r4 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r4.toggleDropdown());
    });
    \u0275\u0275element(2, "fa-icon", 22);
    \u0275\u0275template(3, HeaderComponent_Conditional_9_ng_container_3_Template, 3, 0, "ng-container", 23)(4, HeaderComponent_Conditional_9_ng_template_4_Template, 1, 1, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    \u0275\u0275element(6, "fa-icon", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, HeaderComponent_Conditional_9_Conditional_7_Template, 6, 0, "div", 25);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const showName_r8 = \u0275\u0275reference(5);
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("icon", ctx_r4.faUserCircle);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r4.userName() === void 0)("ngIfElse", showName_r8);
    \u0275\u0275advance(3);
    \u0275\u0275property("icon", ctx_r4.faChevronDown);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r4.dropdownVisible ? 7 : -1);
  }
}
function HeaderComponent_Conditional_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r4.cart.totalProducts(), " ");
  }
}
function HeaderComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, HeaderComponent_Conditional_13_Conditional_0_Template, 2, 1, "span", 29);
  }
  if (rf & 2) {
    const ctx_r4 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r4.cart.totalProducts() > 0 ? 0 : -1);
  }
}
var HeaderComponent = class _HeaderComponent {
  categoryStore;
  router;
  cart;
  userService;
  faSearch = faSearch;
  faUserCircle = faUserCircle;
  faShoppingCart = faShoppingCart;
  faChevronDown = faChevronDown;
  dropdownVisible = false;
  toggleDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }
  searchClicked = output();
  displaySearch = signal(true);
  isUserAuthenticated = signal(false);
  userName = signal("");
  constructor(categoryStore, router, cart, userService) {
    this.categoryStore = categoryStore;
    this.router = router;
    this.cart = cart;
    this.userService = userService;
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.displaySearch.set(event.url === "/home/products");
    });
    const isUserAuthenticatedSignal = toSignal(this.userService.isUserAuthenticated$, { initialValue: false });
    const loggedInUserSignal = toSignal(this.userService.loggedInUser$, {
      initialValue: {
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        pin: "",
        email: ""
      }
    });
    effect(() => {
      this.isUserAuthenticated.set(isUserAuthenticatedSignal());
      this.userName.set(loggedInUserSignal()?.firstName || "");
    });
  }
  onClickSearch(keyword, categoryId) {
    this.searchClicked.emit({
      categoryId: parseInt(categoryId),
      keyword
    });
  }
  navigateToCart() {
    this.router.navigate(["home/cart"]);
  }
  pastOrders() {
    this.router.navigate(["home/pastorders"]);
  }
  logout() {
    this.userService.logout();
  }
  static \u0275fac = function HeaderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeaderComponent)(\u0275\u0275directiveInject(CategoriesStoreItem), \u0275\u0275directiveInject(Router), \u0275\u0275directiveInject(CartStoreItem), \u0275\u0275directiveInject(UserService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeaderComponent, selectors: [["app-header"]], outputs: { searchClicked: "searchClicked" }, decls: 14, vars: 5, consts: [["categoryOptions", ""], ["keyword", ""], ["showName", ""], [1, "fixed", "top-0", "left-0", "z-50", "w-full", "min-h-[5rem]", "shadow-[2px_2px_20px_gray]", "bg-gray-900", "flex", "flex-wrap", "md:flex-nowrap", "items-center", "px-4", "gap-y-2"], [1, "text-white", "px-3", "md:w-[23%]", "w-full", "flex", "items-center"], [1, "text-3xl", "font-bold", "cursor-pointer"], ["routerLink", "/home/products", 1, "cursor-pointer"], [1, "w-full", "md:w-[50%]", "flex", "items-center", "justify-center", "h-[2.5rem]"], [1, "w-full", "bg-white", "flex", "items-center", "rounded-md", "overflow-hidden", "h-full"], [1, "w-full", "md:w-[27%]", "flex", "items-center", "justify-between", "md:justify-end", "gap-4", "text-white", "text-lg"], [1, "flex", "items-center", "gap-2"], [1, "relative", "inline-block", "text-left"], [1, "relative", "flex", "items-center"], ["type", "button", 1, "flex", "items-center", "justify-center", "text-white", "p-2", "rounded-full", "bg-gray-700", "hover:bg-gray-800", "transition-colors", "cursor-pointer", 3, "click"], [1, "text-[1.3em]", 3, "icon"], [1, "bg-gray-300", "h-full", "border-none", "font-semibold", "px-2", "pr-5"], [3, "value"], ["placeholder", "Search...", 1, "w-full", "h-full", "border-none", "outline-none", "px-3"], [1, "w-[10%]", "min-w-[2.5rem]", "h-full", "border-none", "bg-gray-300", "flex", "justify-center", "items-center", "cursor-pointer", 3, "click"], [1, "cursor-pointer", 3, "icon"], ["routerLink", "/home/login", 1, "px-1", "py-1", "rounded", "transition-all", "duration-300", "hover:bg-white", "hover:text-gray-900"], [1, "inline-flex", "items-center", "gap-2", "px-4", "py-2", "bg-gray-700", "text-white", "font-medium", "rounded-md", "hover:bg-gray-800", "transition", "text-base", "cursor-pointer", 3, "click"], [1, "text-[1.3rem]", 3, "icon"], [4, "ngIf", "ngIfElse"], [3, "icon"], [1, "absolute", "right-0", "mt-2", "w-36", "bg-white", "rounded-md", "shadow-md", "border", "border-gray-200", "z-50"], [1, "animate-spin"], [1, "py-1", "text-sm", "text-gray-700"], [1, "block", "px-4", "py-2", "hover:bg-gray-100", "cursor-pointer", 3, "click"], [1, "absolute", "-top-1", "-right-2", "flex", "items-center", "justify-center", "text-[0.7rem]", "font-semibold", "text-white", "bg-amber-500", "rounded-full", "w-5", "h-5"]], template: function HeaderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "h1", 5)(3, "a", 6);
      \u0275\u0275text(4, "My-Store");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(5, "div", 7);
      \u0275\u0275template(6, HeaderComponent_Conditional_6_Template, 9, 1, "div", 8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 9);
      \u0275\u0275template(8, HeaderComponent_Conditional_8_Template, 4, 1, "div", 10)(9, HeaderComponent_Conditional_9_Template, 8, 5, "div", 11);
      \u0275\u0275elementStart(10, "div", 12)(11, "button", 13);
      \u0275\u0275listener("click", function HeaderComponent_Template_button_click_11_listener() {
        return ctx.navigateToCart();
      });
      \u0275\u0275element(12, "fa-icon", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275template(13, HeaderComponent_Conditional_13_Template, 1, 1);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.displaySearch() ? 6 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.isUserAuthenticated() ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isUserAuthenticated() ? 9 : -1);
      \u0275\u0275advance(3);
      \u0275\u0275property("icon", ctx.faShoppingCart);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cart.cart() ? 13 : -1);
    }
  }, dependencies: [FontAwesomeModule, FaIconComponent, RouterLink, CommonModule, NgIf], styles: ["\n\n.navbar[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 5rem;\n  display: flex;\n  align-items: center;\n  background-color: #1f2937;\n  padding: 0 1rem;\n  box-shadow: 5px 5px 20px gray;\n}\n.navbar[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%] {\n  width: 23%;\n  display: flex;\n  align-items: center;\n  color: white;\n  padding: 0 0.75rem;\n}\n.navbar[_ngcontent-%COMP%]   .logo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: bold;\n}\n.navbar[_ngcontent-%COMP%]   .search-container[_ngcontent-%COMP%] {\n  width: 50%;\n  height: 2.5rem;\n  display: flex;\n  align-items: center;\n  background-color: white;\n  border-radius: 0.375rem;\n  overflow: hidden;\n}\n.search-container[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background-color: #d1d5db;\n  height: 100%;\n  border: none;\n  font-weight: 600;\n  padding: 0 0.5rem;\n  padding-right: 1.25rem;\n}\n.search-container[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  border: none;\n  outline: none;\n  padding: 0 0.75rem;\n}\n.search-container[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 10%;\n  height: 100%;\n  border: none;\n  background-color: #d1d5db;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.navbar[_ngcontent-%COMP%]   .user-cart[_ngcontent-%COMP%] {\n  width: 27%;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 1.5rem;\n  color: white;\n  height: 100%;\n}\n.user-cart[_ngcontent-%COMP%]   .auth-links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.auth-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: white;\n  padding: 0.25rem 0.5rem;\n  border-radius: 0.25rem;\n  transition: all 0.3s;\n  text-decoration: none;\n}\n.auth-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background-color: white;\n  color: #1f2937;\n}\n.user-cart[_ngcontent-%COMP%]   .icons[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  font-size: 1.3em;\n}\n/*# sourceMappingURL=header.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeaderComponent, [{
    type: Component,
    args: [{ selector: "app-header", imports: [FontAwesomeModule, RouterLink, CommonModule], template: '<div\n  class="fixed top-0 left-0 z-50 w-full min-h-[5rem] shadow-[2px_2px_20px_gray] bg-gray-900 flex flex-wrap md:flex-nowrap items-center px-4 gap-y-2"\n>\n  <!-- Logo -->\n  <div class="text-white px-3 md:w-[23%] w-full flex items-center">\n    <h1 class="text-3xl font-bold cursor-pointer">\n      <a routerLink="/home/products" class="cursor-pointer">My-Store</a>\n    </h1>\n  </div>\n\n  <!-- Search Bar -->\n  <div class="w-full md:w-[50%] flex items-center justify-center h-[2.5rem]">\n    @if(displaySearch()){\n    <div\n      class="w-full bg-white flex items-center rounded-md overflow-hidden h-full"\n    >\n      <select\n        #categoryOptions\n        class="bg-gray-300 h-full border-none font-semibold px-2 pr-5"\n      >\n        @for (category of categoryStore.topLevelCategories(); track $index) {\n        <option [value]="category.id">{{ category.category }}</option>\n        }\n      </select>\n      <input\n        #keyword\n        class="w-full h-full border-none outline-none px-3"\n        placeholder="Search..."\n      />\n      <button\n        (click)="onClickSearch(keyword.value, categoryOptions.value)"\n        class="w-[10%] min-w-[2.5rem] h-full border-none bg-gray-300 flex justify-center items-center cursor-pointer"\n      >\n        <fa-icon [icon]="faSearch" class="cursor-pointer"></fa-icon>\n      </button>\n    </div>\n    }\n  </div>\n\n  <!-- Auth & Cart -->\n  <div\n    class="w-full md:w-[27%] flex items-center justify-between md:justify-end gap-4 text-white text-lg"\n  >\n    @if (!isUserAuthenticated()) {\n    <div class="flex items-center gap-2">\n      <fa-icon [icon]="faUserCircle" class="text-[1.3em]"></fa-icon>\n      <a\n        routerLink="/home/login"\n        class="px-1 py-1 rounded transition-all duration-300 hover:bg-white hover:text-gray-900"\n        >Sign in / Join</a\n      >\n    </div>\n    } @if (isUserAuthenticated()) {\n    <div class="relative inline-block text-left">\n      <button\n        (click)="toggleDropdown()"\n        class="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 text-white font-medium rounded-md hover:bg-gray-800 transition text-base cursor-pointer"\n      >\n        <fa-icon [icon]="faUserCircle" class="text-[1.3rem]"></fa-icon>\n        <ng-container *ngIf="userName() === undefined; else showName">\n          <span class="animate-spin">\u23F3</span>\n        </ng-container>\n        <ng-template #showName>\n          Hi {{ userName() }}\n        </ng-template>\n        <fa-icon [icon]="faChevronDown"></fa-icon>\n      </button>\n\n      @if (dropdownVisible) {\n      <div\n        class="absolute right-0 mt-2 w-36 bg-white rounded-md shadow-md border border-gray-200 z-50"\n      >\n        <ul class="py-1 text-sm text-gray-700">\n          <li class="block px-4 py-2 hover:bg-gray-100 cursor-pointer" (click)="pastOrders()">\n            Past Orders\n          </li>\n          <li class="block px-4 py-2 hover:bg-gray-100 cursor-pointer" (click)="logout()">\n            Logout\n          </li>\n        </ul>\n      </div>\n      }\n    </div>\n    }\n\n    <div class="relative flex items-center">\n      <button\n        type="button"\n        class="flex items-center justify-center text-white p-2 rounded-full bg-gray-700 hover:bg-gray-800 transition-colors cursor-pointer"\n        (click)="navigateToCart()"\n      >\n        <fa-icon [icon]="faShoppingCart" class="text-[1.3em]"></fa-icon>\n      </button>\n\n      @if (cart.cart()) { @if (cart.totalProducts() > 0) {\n      <span\n        class="absolute -top-1 -right-2 flex items-center justify-center text-[0.7rem] font-semibold text-white bg-amber-500 rounded-full w-5 h-5"\n      >\n        {{ cart.totalProducts() }}\n      </span>\n      } }\n    </div>\n  </div>\n</div>\n', styles: ["/* src/app/components/home/header/header.component.css */\n.navbar {\n  width: 100%;\n  min-height: 5rem;\n  display: flex;\n  align-items: center;\n  background-color: #1f2937;\n  padding: 0 1rem;\n  box-shadow: 5px 5px 20px gray;\n}\n.navbar .logo {\n  width: 23%;\n  display: flex;\n  align-items: center;\n  color: white;\n  padding: 0 0.75rem;\n}\n.navbar .logo h1 {\n  font-size: 1.75rem;\n  font-weight: bold;\n}\n.navbar .search-container {\n  width: 50%;\n  height: 2.5rem;\n  display: flex;\n  align-items: center;\n  background-color: white;\n  border-radius: 0.375rem;\n  overflow: hidden;\n}\n.search-container select {\n  background-color: #d1d5db;\n  height: 100%;\n  border: none;\n  font-weight: 600;\n  padding: 0 0.5rem;\n  padding-right: 1.25rem;\n}\n.search-container input {\n  width: 100%;\n  height: 100%;\n  border: none;\n  outline: none;\n  padding: 0 0.75rem;\n}\n.search-container button {\n  width: 10%;\n  height: 100%;\n  border: none;\n  background-color: #d1d5db;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.navbar .user-cart {\n  width: 27%;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 1.5rem;\n  color: white;\n  height: 100%;\n}\n.user-cart .auth-links {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.auth-links a {\n  color: white;\n  padding: 0.25rem 0.5rem;\n  border-radius: 0.25rem;\n  transition: all 0.3s;\n  text-decoration: none;\n}\n.auth-links a:hover {\n  background-color: white;\n  color: #1f2937;\n}\n.user-cart .icons {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  font-size: 1.3em;\n}\n/*# sourceMappingURL=header.component.css.map */\n"] }]
  }], () => [{ type: CategoriesStoreItem }, { type: Router }, { type: CartStoreItem }, { type: UserService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeaderComponent, { className: "HeaderComponent", filePath: "src/app/components/home/header/header.component.ts", lineNumber: 24 });
})();

// src/app/components/home/catnavigation/catnavigation.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function CatnavigationComponent_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 2)(1, "a", 5);
    \u0275\u0275listener("click", function CatnavigationComponent_Conditional_6_For_2_Template_a_click_1_listener() {
      const category_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.onCategoryClick(category_r2.id));
    });
    \u0275\u0275text(2);
    \u0275\u0275element(3, "span", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const category_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", category_r2.category, " ");
  }
}
function CatnavigationComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275repeaterCreate(1, CatnavigationComponent_Conditional_6_For_2_Template, 4, 1, "li", 2, _forTrack0);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.categoryStore.topLevelCategories());
  }
}
var CatnavigationComponent = class _CatnavigationComponent {
  categoryStore;
  router;
  categoryClicked = output();
  displayOptions = signal(true);
  constructor(categoryStore, router) {
    this.categoryStore = categoryStore;
    this.router = router;
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.displayOptions.set(event.url === "/home/products");
    });
  }
  onCategoryClick(categoryId) {
    this.categoryClicked.emit(categoryId);
  }
  static \u0275fac = function CatnavigationComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CatnavigationComponent)(\u0275\u0275directiveInject(CategoriesStoreItem), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CatnavigationComponent, selectors: [["app-catnavigation"]], outputs: { categoryClicked: "categoryClicked" }, decls: 7, vars: 1, consts: [[1, "bg-gray-800", "border-t", "border-gray-600"], [1, "flex"], [1, "list-none", "inline-block", "mx-4", "py-1.5", "h-10", "relative", "group"], ["routerLink", "/home/products", 1, "text-white", "text-sm", "font-bold", "no-underline", "relative", "pb-0.5"], [1, "absolute", "left-0", "bottom-0", "w-0", "h-[2px]", "bg-red-500", "transition-all", "group-hover:w-full"], [1, "text-white", "text-sm", "font-bold", "no-underline", "relative", "pb-0.5", "cursor-pointer", 3, "click"]], template: function CatnavigationComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "ul", 1)(2, "li", 2)(3, "a", 3);
      \u0275\u0275text(4, "Home ");
      \u0275\u0275element(5, "span", 4);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, CatnavigationComponent_Conditional_6_Template, 3, 0, "ng-container");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.displayOptions() ? 6 : -1);
    }
  }, dependencies: [FontAwesomeModule, RouterLink], styles: ["\n\n.flex[_ngcontent-%COMP%] {\n  display: flex;\n}\n.inline-block[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.list-none[_ngcontent-%COMP%] {\n  list-style: none;\n}\n.relative[_ngcontent-%COMP%] {\n  position: relative;\n}\n.mx-4[_ngcontent-%COMP%] {\n  margin-left: 1rem;\n  margin-right: 1rem;\n}\n.py-1\\.5[_ngcontent-%COMP%] {\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}\n.h-10[_ngcontent-%COMP%] {\n  height: 2.5rem;\n}\n.bg-gray-800[_ngcontent-%COMP%] {\n  background-color: #1f2937;\n}\n.border-t[_ngcontent-%COMP%] {\n  border-top: 1px solid;\n}\n.border-gray-600[_ngcontent-%COMP%] {\n  border-color: #4b5563;\n}\n.text-white[_ngcontent-%COMP%] {\n  color: #ffffff;\n}\n.text-sm[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n}\n.font-bold[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n.no-underline[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.underline-anim[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  height: 2px;\n  width: 0;\n  background-color: #ef4444;\n  transition: width 0.3s ease-in-out;\n}\n.group[_ngcontent-%COMP%]:hover   .underline-anim[_ngcontent-%COMP%] {\n  width: 100%;\n}\n/*# sourceMappingURL=catnavigation.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CatnavigationComponent, [{
    type: Component,
    args: [{ selector: "app-catnavigation", imports: [FontAwesomeModule, RouterLink], template: '<div class="bg-gray-800 border-t border-gray-600">\n  <ul class="flex">\n    <li class="list-none inline-block mx-4 py-1.5 h-10 relative group">\n      <a\n        routerLink="/home/products"\n        class="text-white text-sm font-bold no-underline relative pb-0.5"\n        >Home\n        <span\n          class="absolute left-0 bottom-0 w-0 h-[2px] bg-red-500 transition-all group-hover:w-full"\n        ></span>\n      </a>\n    </li>\n    @if (displayOptions()) {\n      <ng-container>\n        @for (category of categoryStore.topLevelCategories(); track category.id) {\n          <li class="list-none inline-block mx-4 py-1.5 h-10 relative group">\n            <a\n            (click)="onCategoryClick(category.id)"\n            class="text-white text-sm font-bold no-underline relative pb-0.5 cursor-pointer"\n              >{{ category.category }}\n              <span\n                class="absolute left-0 bottom-0 w-0 h-[2px] bg-red-500 transition-all group-hover:w-full"\n              ></span>\n            </a>\n          </li>\n        }\n      </ng-container>\n    }\n  </ul>\n</div>\n', styles: ["/* src/app/components/home/catnavigation/catnavigation.component.css */\n.flex {\n  display: flex;\n}\n.inline-block {\n  display: inline-block;\n}\n.list-none {\n  list-style: none;\n}\n.relative {\n  position: relative;\n}\n.mx-4 {\n  margin-left: 1rem;\n  margin-right: 1rem;\n}\n.py-1\\.5 {\n  padding-top: 0.375rem;\n  padding-bottom: 0.375rem;\n}\n.h-10 {\n  height: 2.5rem;\n}\n.bg-gray-800 {\n  background-color: #1f2937;\n}\n.border-t {\n  border-top: 1px solid;\n}\n.border-gray-600 {\n  border-color: #4b5563;\n}\n.text-white {\n  color: #ffffff;\n}\n.text-sm {\n  font-size: 0.875rem;\n}\n.font-bold {\n  font-weight: bold;\n}\n.no-underline {\n  text-decoration: none;\n}\n.underline-anim {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  height: 2px;\n  width: 0;\n  background-color: #ef4444;\n  transition: width 0.3s ease-in-out;\n}\n.group:hover .underline-anim {\n  width: 100%;\n}\n/*# sourceMappingURL=catnavigation.component.css.map */\n"] }]
  }], () => [{ type: CategoriesStoreItem }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CatnavigationComponent, { className: "CatnavigationComponent", filePath: "src/app/components/home/catnavigation/catnavigation.component.ts", lineNumber: 15 });
})();

// src/app/components/home/home.component.ts
var HomeComponent = class _HomeComponent {
  categoriesStoreItem;
  productsStoreItem;
  router;
  constructor(categoriesStoreItem, productsStoreItem, router) {
    this.categoriesStoreItem = categoriesStoreItem;
    this.productsStoreItem = productsStoreItem;
    this.router = router;
    this.categoriesStoreItem.loadCategories();
    this.productsStoreItem.loadProducts();
    router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      if (event.url === "/home") {
        this.router.navigate(["/home/products"]);
      }
    });
  }
  onSelectCategory(categoryId) {
    this.productsStoreItem.loadProducts({ mainCategory: categoryId });
  }
  onSearchKeyword(searchKeyword) {
    this.productsStoreItem.loadProducts({
      mainCategory: searchKeyword.categoryId,
      keyword: searchKeyword.keyword
    });
  }
  static \u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomeComponent)(\u0275\u0275directiveInject(CategoriesStoreItem), \u0275\u0275directiveInject(ProductsStoreItem), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], features: [\u0275\u0275ProvidersFeature([CategoryService, CategoriesStoreItem, ProductsStoreItem, ProductsService, UserService])], decls: 3, vars: 0, consts: [[3, "searchClicked"], [3, "categoryClicked"]], template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "app-header", 0);
      \u0275\u0275listener("searchClicked", function HomeComponent_Template_app_header_searchClicked_0_listener($event) {
        return ctx.onSearchKeyword($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1, "app-catnavigation", 1);
      \u0275\u0275listener("categoryClicked", function HomeComponent_Template_app_catnavigation_categoryClicked_1_listener($event) {
        return ctx.onSelectCategory($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275element(2, "router-outlet");
    }
  }, dependencies: [
    HeaderComponent,
    CatnavigationComponent,
    RouterOutlet
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", imports: [
      HeaderComponent,
      CatnavigationComponent,
      RouterOutlet
    ], providers: [CategoryService, CategoriesStoreItem, ProductsStoreItem, ProductsService, UserService], template: '<app-header (searchClicked)="onSearchKeyword($event)"></app-header>\n<app-catnavigation (categoryClicked)="onSelectCategory($event)"></app-catnavigation>\n\n<router-outlet></router-outlet>' }]
  }], () => [{ type: CategoriesStoreItem }, { type: ProductsStoreItem }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/components/home/home.component.ts", lineNumber: 30 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-PO7SIIZS.js.map
