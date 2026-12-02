"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_USER_header_header_component_ts"],{

/***/ 36986:
/*!*************************************************!*\
  !*** ./src/app/USER/header/header.component.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HeaderComponent: () => (/* binding */ HeaderComponent)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/company-logo/company-logo.component */ 14812);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var _logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../logistics/logistics-api.service */ 4193);











function HeaderComponent_app_company_logo_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "app-company-logo", 19);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx_r0.data.companyId.name)("letters", ctx_r0.data.companyId.logoText)("compact", true);
  }
}
function HeaderComponent_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, "CN");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, "CargoNest");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function HeaderComponent_li_8_a_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "a", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_li_8_a_1_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r13);
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r12.closeMenus());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "i", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("active", ctx_r9.linkActive(item_r7));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("routerLink", item_r7.routerLink)("fragment", item_r7.fragment);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassMap"](item_r7.icon || "pi pi-th-large");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r9.menuLabel(item_r7.label));
  }
}
function HeaderComponent_li_8_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_li_8_button_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r17);
      const index_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]().index;
      const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r15.toggleMenu(index_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "i", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "i", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    const index_r8 = ctx_r18.index;
    const item_r7 = ctx_r18.$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("expanded", ctx_r10.openMenu === index_r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-expanded", ctx_r10.openMenu === index_r8)("aria-controls", "nav-group-" + index_r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassMap"](item_r7.icon || "pi pi-folder");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r10.menuLabel(item_r7.label));
  }
}
function HeaderComponent_li_8_div_3_a_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "a", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_li_8_div_3_a_3_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r21.closeMenus());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "i", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const child_r20 = ctx.$implicit;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("routerLink", child_r20.routerLink);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r19.menuLabel(child_r20.label));
  }
}
function HeaderComponent_li_8_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 28)(1, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, HeaderComponent_li_8_div_3_a_3_Template, 4, 2, "a", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    const index_r8 = ctx_r23.index;
    const item_r7 = ctx_r23.$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("id", "nav-group-" + index_r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r11.menuLabel(item_r7.label));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", item_r7.items);
  }
}
function HeaderComponent_li_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "li", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, HeaderComponent_li_8_a_1_Template, 3, 7, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, HeaderComponent_li_8_button_2_Template, 4, 7, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, HeaderComponent_li_8_div_3_Template, 4, 3, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const index_r8 = ctx.index;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("group-active", ctx_r3.groupActive(item_r7));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !item_r7.items);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", item_r7.items);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", item_r7.items && ctx_r3.openMenu === index_r8);
  }
}
function HeaderComponent_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "i", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r4.visibleBranchName);
  }
}
function HeaderComponent_span_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("Wallet ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind2"](2, 1, ctx_r5.branchWalletPaise / 100, "INR"), "");
  }
}
function HeaderComponent_div_20_small_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r24.data.branchId.name);
  }
}
function HeaderComponent_div_20_a_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "a", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_div_20_a_7_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r27);
      const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r26.closeMenus());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "i", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "My profile");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("routerLink", ctx_r25.profileRoute);
  }
}
function HeaderComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 36)(1, "div", 37)(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, HeaderComponent_div_20_small_6_Template, 2, 1, "small", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, HeaderComponent_div_20_a_7_Template, 3, 1, "a", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_div_20_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r29);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r28.logout());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](9, "i", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10, "Sign out");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"]((ctx_r6.data == null ? null : ctx_r6.data.name) || (ctx_r6.data == null ? null : ctx_r6.data.username) || "Your account");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r6.token.roleLabel((ctx_r6.data == null ? null : ctx_r6.data.role) || ctx_r6.token.getRole() || "staff"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r6.data == null ? null : ctx_r6.data.branchId == null ? null : ctx_r6.data.branchId.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r6.isCompanyAccount);
  }
}
class HeaderComponent {
  get homeRoute() {
    if (this.token.isCompany()) return '/create-admin';
    if (this.token.isAdmin()) return '/dashboard';
    switch (this.token.getRole()) {
      case 'company_admin':
        return '/dashboard';
      case 'admin':
        return '/dashboard';
      case 'staff':
        return '/booking';
      case 'accountant':
        return '/reports';
      case 'superviser':
        return '/booking';
      case 'driver':
        return '/parcel-delivery';
      default:
        return '/login';
    }
  }
  get profileRoute() {
    return this.token.isCompany() ? '/create-admin' : this.token.isAdmin() ? '/adminprofile' : '/profile';
  }
  get visibleBranchName() {
    return this.pickupWalletBranch === undefined ? this.data?.branchId?.name : this.walletBranchName;
  }
  ngOnChanges(changes) {
    if (changes['pickupWalletBranch'] && !changes['pickupWalletBranch'].firstChange) void this.loadBranchWallet();
  }
  loadBranchWallet() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const request = ++_this.walletRequest;
      _this.branchWalletPaise = null;
      _this.walletBranchName = '';
      const branch = _this.pickupWalletBranch;
      if (branch === null || !_this.token.isLogged() || !branch && _this.token.isCompany()) return;
      try {
        const wallet = yield _this.logisticsApi.get('/workspace/branch-wallet', {
          branch
        });
        if (request !== _this.walletRequest) return;
        _this.branchWalletPaise = wallet.balancePaise;
        _this.walletBranchName = wallet.branchName || '';
      } catch {
        // An unsuccessful lookup stays blank so the previous pickup balance cannot be shown.
      }
    })();
  }
  closeMenus() {
    this.openMenu = null;
    this.mobileOpen = false;
    this.profileOpen = false;
  }
  toggleMenu(index) {
    this.profileOpen = false;
    this.openMenu = this.openMenu === index ? null : index;
  }
  toggleProfile() {
    this.profileOpen = !this.profileOpen;
    this.openMenu = null;
    this.mobileOpen = false;
  }
  toggleMobile() {
    this.mobileOpen = !this.mobileOpen;
    this.profileOpen = false;
    this.openMenu = null;
  }
  menuLabel(label) {
    return (label || '').replace(/[^a-zA-Z0-9 /&()-]/g, '').trim();
  }
  linkActive(item) {
    const [path, fragment] = this.router.url.split('#');
    return item.routerLink?.[0] === path.split('?')[0] && (item.fragment || '') === (fragment || '');
  }
  groupActive(item) {
    return !!item.items?.some(child => child.routerLink?.[0] === this.router.url.split('?')[0]);
  }
  outsideClick(event) {
    if (!event.target?.closest?.('app-header')) this.closeMenus();
  }
  constructor(router, token, api, activeroute, logisticsApi) {
    this.router = router;
    this.token = token;
    this.api = api;
    this.activeroute = activeroute;
    this.logisticsApi = logisticsApi;
    this.profileOpen = false;
    this.isCompanyAccount = false;
    this.branchWalletPaise = null;
    this.walletBranchName = '';
    this.walletRequest = 0;
    this.openMenu = null;
    this.mobileOpen = false;
    this.model = [];
  }
  logout() {
    this.token.signOut();
  }
  ngOnInit() {
    this.model = [];
    this.isCompanyAccount = this.token.isCompany();
    void this.loadBranchWallet();
    if (this.isCompanyAccount) {
      const company = this.token.getUser()?.company;
      this.data = {
        companyId: company,
        name: company?.customerName || company?.name || 'Company account',
        role: 'company_admin'
      };
      this.model = [{
        label: 'Overview',
        icon: 'pi pi-home',
        routerLink: ['/create-admin'],
        fragment: 'overview'
      }, {
        label: 'Company logo',
        icon: 'pi pi-palette',
        routerLink: ['/create-admin'],
        fragment: 'company-brand'
      }, {
        label: 'Subscription & payments',
        icon: 'pi pi-credit-card',
        routerLink: ['/create-admin'],
        fragment: 'company-billing'
      }, {
        label: 'Company Accounts',
        icon: 'pi pi-wallet',
        routerLink: ['/create-admin'],
        fragment: 'company-accounts'
      }, {
        label: 'Branches',
        icon: 'pi pi-building',
        routerLink: ['/create-admin'],
        fragment: 'company-branches'
      }, {
        label: 'Admins & team',
        icon: 'pi pi-users',
        routerLink: ['/create-admin'],
        fragment: 'company-team'
      }];
      return;
    }
    if (this.token.isAdmin()) {
      this.model = [{
        label: 'Dashboard',
        icon: 'pi pi-fw pi-home',
        routerLink: ['/dashboard']
      }, {
        label: 'Bookings ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Parcel Booking',
          routerLink: ['/booking']
        }, {
          label: 'Offline Loading',
          routerLink: ['/parcelloading']
        }, {
          label: 'Parcel Unloading',
          routerLink: ['/parcelunloading']
        }, {
          label: 'Branch to Branch Loading',
          routerLink: ['/parcel-branch']
        }, {
          label: 'Parcel Delivery',
          routerLink: ['/parcel-delivery']
        }, {
          label: 'Cancel Booking',
          routerLink: ['/cancel-booking']
        }, {
          label: 'Parcel Status Details',
          routerLink: ['/gnrnumberstatus']
        }, {
          label: 'Branch to Branch Unloading',
          routerLink: ['/barnchtobranchunloading']
        }, {
          label: 'Vouchers List Offline',
          routerLink: ['/voucherslistoffline']
        }]
      }, {
        label: 'Credit Accounts ▼',
        icon: 'pi pi-fw pi-file',
        items: [{
          label: 'Credit Parties',
          routerLink: ['/credit-parties']
        }, {
          label: 'Generate Credit Statement',
          routerLink: ['/creditvouchergenerate']
        }, {
          label: 'Credit Statements',
          routerLink: ['/voucherdetailscf']
        }]
      }, {
        label: 'Parcel Report ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Today Booking Report',
          routerLink: ['/bookingreport']
        }, {
          label: 'Booking Report ',
          routerLink: ['/reportsdashboard']
        }, {
          label: 'Collection Report',
          routerLink: ['/collectionreport']
        }, {
          label: 'Consolidated Report',
          routerLink: ['/Consolidate']
        },
        // { label: 'GST Report', routerLink: ['/gdtreport'] },
        {
          label: 'Status Date Different Report',
          routerLink: ['/parcelstatusdate']
        }, {
          label: 'Pending Delivery Stock Report ',
          routerLink: ['/pending-delivery']
        }, {
          label: 'Pending Delivery Luggage Report',
          routerLink: ['/pendingluggage']
        }, {
          label: 'Dispatched Stock Report',
          routerLink: ['/dispatchedreport']
        }, {
          label: 'Received Stock Report',
          routerLink: ['/receivedstock-report']
        }, {
          label: 'Delivered Report',
          routerLink: ['/report-delivery']
        }, {
          label: 'Pending Dispatched Stock Report',
          routerLink: ['/pending-dispatchedStock-report']
        }, {
          label: 'Dispatched Memo Report',
          routerLink: ['/dispacthed-memo-report']
        }, {
          label: 'Parcel Incoming Report',
          routerLink: ['/incoming-report']
        }]
      },
      // {
      //   label: 'Others ▼',
      //   icon: 'pi pi-fw pi-database',
      //   items: [
      //     { label: 'Add Package Type', icon: 'pi pi-fw pi-user-edit', routerLink: ['/addpackagetype'] },
      //   ]
      //  },
      {
        label: 'Create Data ▼',
        icon: 'pi pi-user',
        items: [{
          label: 'Add Branch',
          icon: 'pi pi-user-edit',
          routerLink: ['/createbranch']
        }, {
          label: 'Team & permissions',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/createemployee']
        }, {
          label: 'Add Vehicle',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/createvehicle']
        }]
      }, {
        // label: 'Setting',
        label: 'Others ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Profile',
          routerLink: ['/adminprofile']
        }, {
          label: 'Add City',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/createcity']
        }, {
          label: 'Add Dispatch Type',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/adddispatchtype']
        }, {
          label: 'Add Charges',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/addextracharges']
        }, {
          label: 'Add Package Type',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/addpackagetype']
        }]
      }, {
        label: 'Setting ▼',
        icon: 'pi pi-fw pi-database'
        // items: [
        //   { label: 'Add Package Type', icon: 'pi pi-fw pi-user-edit', routerLink: ['/addpackagetype'] },
        // ]
      }];
    }

    if (this.token.isEmployee()) {
      this.model = [
      // {
      //   label: 'Dashboard',
      //   icon: 'pi pi-fw pi-home',
      //   routerLink: ['/employee-dashboard'],
      // },
      {
        label: 'Bookings ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Parcel Booking',
          routerLink: ['/employee-booking']
        }, {
          label: 'Offline Loading',
          routerLink: ['/employee-loading']
        }, {
          label: 'Parcel Unloading',
          routerLink: ['/employee-unloading']
        }, {
          label: 'Branch to Branch Loading',
          routerLink: ['/employee-branch-loading']
        }, {
          label: 'Parcel Delivery',
          routerLink: ['/employee-parcel-devlivery']
        }, {
          label: 'Cancel Booking',
          routerLink: ['/employee-parcel-cancel']
        }, {
          label: 'Parcel Status Details',
          routerLink: ['/employee-status']
        }, {
          label: 'Branch to Branch Unloading',
          routerLink: ['/employee-branch-unloading']
        }, {
          label: 'Vouchers List Offline',
          routerLink: ['/employee-voucherdetails']
        }]
      }, {
        label: 'Credit Accounts ▼',
        icon: 'pi pi-fw pi-file',
        items: [{
          label: 'Credit Parties',
          routerLink: ['/credit-parties']
        }, {
          label: 'Generate Credit Statement',
          routerLink: ['/creditvouchergenerate']
        }, {
          label: 'Credit Statements',
          routerLink: ['/voucherdetailscf']
        }]
      }, {
        label: 'Parcel Report ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Today Booking Report',
          routerLink: ['/todaybooking']
        }, {
          label: 'Booking Report ',
          routerLink: ['/dashboard-report']
        }, {
          label: 'Collection Report',
          routerLink: ['/collection-report']
        }, {
          label: 'Consolidated Report',
          routerLink: ['/conslidated-report']
        },
        // { label: 'GST Report', routerLink: ['/gdtreport'] },
        {
          label: 'Status Date Different Report',
          routerLink: ['/parcel-status']
        }, {
          label: 'Pending Delivery Stock Report ',
          routerLink: ['/pending-deliverystock']
        }, {
          label: 'Pending Delivery Luggage Report',
          routerLink: ['/pending-luggage']
        }, {
          label: 'Dispatched Stock Report',
          routerLink: ['/dispacthedstock-report']
        }, {
          label: 'Received Stock Report',
          routerLink: ['/received-stock']
        }, {
          label: 'Delivered Report',
          routerLink: ['/deliverystock-report']
        }, {
          label: 'Pending Dispatched Stock Report',
          routerLink: ['/pendingdispached-stock-report']
        }, {
          label: 'Dispatched Memo Report',
          routerLink: ['/memo-stock-report']
        }, {
          label: 'Parcel Incoming Report',
          routerLink: ['/incomingreport']
        }]
      }, {
        label: 'Profile',
        icon: 'pi pi-fw pi-user-edit',
        routerLink: ['/profile']
      }];
    }
    if (this.token.isSubAdmin()) {
      this.model = [{
        label: 'Dashboard',
        icon: 'pi pi-home',
        routerLink: ['/dashboard']
      },
      // {
      //   label: 'Dashboard',
      //   icon: 'pi pi-database',
      //   routerLink: ['/sub-dashboard'],
      // },
      {
        label: 'Bookings ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Parcel Booking',
          routerLink: ['/sub-booking']
        }, {
          label: 'Offline Loading',
          routerLink: ['/sub-loading']
        }, {
          label: 'Parcel Unloading',
          routerLink: ['/sub-unloading']
        }, {
          label: 'Branch to Branch Loading',
          routerLink: ['/sub-branch-loading']
        }, {
          label: 'Parcel Delivery',
          routerLink: ['/parcel-delivery']
        }, {
          label: 'Cancel Booking',
          routerLink: ['/cancel-booking']
        }, {
          label: 'Parcel Status Details',
          routerLink: ['/gnrnumberstatus']
        }, {
          label: 'Branch to Branch Unloading',
          routerLink: ['/sub-branch-unloading']
        }, {
          label: 'Vouchers List Offline',
          routerLink: ['/sub-parcelvoucher-details']
        }]
      }, {
        label: 'Credit Accounts ▼',
        icon: 'pi pi-fw pi-file',
        items: [{
          label: 'Credit Parties',
          routerLink: ['/credit-parties']
        }, {
          label: 'Generate Credit Statement',
          routerLink: ['/creditvouchergenerate']
        }, {
          label: 'Credit Statements',
          routerLink: ['/voucherdetailscf']
        }]
      }, {
        label: 'Parcel Report ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Today Booking Report',
          routerLink: ['/sub-todaybooking']
        }, {
          label: 'Booking Report ',
          routerLink: ['/sub-dashboard']
        }, {
          label: 'Collection Report',
          routerLink: ['/sub-collection']
        }, {
          label: 'Consolidated Report',
          routerLink: ['/sub-consolidate']
        },
        // { label: 'GST Report', routerLink: ['/gdtreport'] },
        {
          label: 'Status Date Different Report',
          routerLink: ['/sub-datedifferent']
        }, {
          label: 'Pending Delivery Stock Report ',
          routerLink: ['/sub-pendingdelivery']
        }, {
          label: 'Pending Delivery Luggage Report',
          routerLink: ['/sub-pendingluaggage']
        }, {
          label: 'Dispatched Stock Report',
          routerLink: ['/sub-dispatched']
        }, {
          label: 'Received Stock Report',
          routerLink: ['/sub-received']
        }, {
          label: 'Delivered Report',
          routerLink: ['/sub-deliverystock']
        }, {
          label: 'Pending Dispatched Stock Report',
          routerLink: ['/sub-pendingdispatch']
        }, {
          label: 'Dispatched Memo Report',
          routerLink: ['/sub-memo-dispathed']
        }, {
          label: 'Parcel Incoming Report',
          routerLink: ['/sub-incoming-luggage']
        }]
      }, {
        label: 'Others ▼',
        icon: 'pi pi-fw pi-database',
        items: [{
          label: 'Add Package Type',
          icon: 'pi pi-fw pi-user-edit',
          routerLink: ['/addpackagetype']
        }]
      }];
      // ;;
      // this.model = [//
      //   {
      //     label: 'Dashboard',
      //     icon: 'pi pi-database',
      //     routerLink: ['/booking'],
      //   },
      //   {
      //     label: 'Bookings ▼',
      //     icon: 'pi pi-fw pi-database',
      //     items: [
      //       { label: 'Parcel Booking', routerLink: ['/booking'] },
      //       { label: 'Offline Loading', routerLink: ['/parcelloading'] },
      //       { label: 'Parcel Unloading', routerLink: ['/parcelunloading'] },
      //       { label: 'Branch to Branch Loading', routerLink: ['/parcel-branch'] },
      //       { label: 'Parcel Delivery', routerLink: ['/parcel-delivery'] },
      //       { label: 'Cancel Booking', routerLink: ['/cancel-booking'] },
      //       { label: 'Parcel Status', routerLink: ['/gnrnumberstatus'] },
      //       { label: 'Branch to Branch Unloading', routerLink: ['/barnchtobranchunloading'] },
      //       { label: 'Vouchers List Offline', routerLink: ['/voucherslistoffline'] },
      //     ]
      //   },
      //   {
      //     label: 'Credit Accounts ▼',
      //     icon: 'pi pi-fw pi-file',
      //     items: [
      //       { label: 'Credit Parties', routerLink: ['/credit-parties'] },
      //       { label: 'Generate Credit Statement', routerLink: ['/creditvouchergenerate'] },
      //       { label: 'Credit Statements', routerLink: ['/voucherdetailscf'] },
      //     ],
      //   },
      //   {
      //     label: 'Parcel Report ▼',
      //     icon: 'pi pi-fw pi-database',
      //     items: [
      //       { label: 'Today Booking Report', routerLink: ['/bookingreport'] },
      //       { label: 'Booking Report ', routerLink: ['/reportsdashboard'] },
      //       { label: 'Collection Report', routerLink: ['/collectionreport'] },
      //       { label: 'Consolidated Report', routerLink: ['/Consolidate'] },
      //       { label: 'GST Report', routerLink: ['/gdtreport'] },
      //       { label: 'Status Date Different Report', routerLink: ['/parcelstatusdate'] },
      //       { label: 'Pending Delivery Stock Report ', routerLink: ['/pending-delivery'] },
      //       { label: 'Pending Delivery Luggage Report', routerLink: ['/pendingluggage'] },
      //       { label: 'Dispatched Stock Report', routerLink: ['/dispatchedreport'] },
      //       { label: 'Received Stock Report', routerLink: ['/receivedstock-report'] },
      //       { label: 'Delivered Report', routerLink: ['/report-delivery'] },
      //       { label: 'Pending Dispatched Stock Report', routerLink: ['/pending-dispatchedStock-report'] },
      //       { label: 'Dispatched Memo Report', routerLink: ['/dispacthed-memo-report'] },
      //       { label: 'Parcel Incoming Report', routerLink: ['/incoming-report'] },
      //     ],
      //   },
      //   {
      //     label: 'Others ▼',
      //     icon: 'pi pi-fw pi-database',
      //     items: [
      //       { label: 'Add Package Type', icon: 'pi pi-fw pi-user-edit', routerLink: ['/addpackagetype'] },
      //     ]
      //    },
      // ];
    }

    if (this.token.isAccountant()) {
      this.model = [{
        label: 'Reports',
        icon: 'pi pi-fw pi-file',
        routerLink: ['/reports']
      }];
    }
    if (this.token.isSuperviser()) {
      this.model = [{
        label: 'Tasks',
        icon: 'pi pi-fw pi-briefcase',
        routerLink: ['/booking']
      }];
    }
    if (this.token.isDriver()) {
      this.model = [{
        label: 'Delivery',
        icon: 'pi pi-fw pi-truck',
        routerLink: ['/parcel-delivery']
      }];
    }
    // Account navigation lives only in the user dropdown.
    this.model = this.model.filter(item => this.menuLabel(item.label).toLowerCase() !== 'profile').map(item => item.items ? {
      ...item,
      items: item.items.filter(child => this.menuLabel(child.label).toLowerCase() !== 'profile')
    } : item);
    // Keep the booking entry and tracking list together for every role.
    this.model = this.model.map(item => {
      if (!item.items || this.menuLabel(item.label).toLowerCase() !== 'bookings') return item;
      const rest = item.items.filter(child => !['/booking', '/sub-booking', '/employee-booking', '/workspace-booking', '/workspace/bookings'].includes(child.routerLink?.[0]));
      return {
        ...item,
        items: [{
          label: 'Parcel Booking',
          routerLink: [this.token.isSubAdmin() ? '/sub-booking' : this.token.isEmployee() ? '/employee-booking' : '/booking']
        }, ...rest]
      };
    });
    if (this.token.isAdmin()) this.model.push({
      label: 'Settings',
      items: [{
        label: 'Courier services',
        routerLink: ['/courier-services']
      }, {
        label: 'Subscription & quota',
        routerLink: ['/subscription']
      }, {
        label: 'Franchise allowances',
        routerLink: ['/franchise-allowance']
      }, {
        label: 'Booking allowance ledger',
        routerLink: ['/franchise-allowance']
      }]
    });else this.model.push({
      label: 'Courier services',
      icon: 'pi pi-truck',
      routerLink: ['/courier-services']
    });
    // Keep setup links together while retaining the current role's allowed routes.
    const setupGroups = new Set(['create data', 'others', 'setting', 'settings']);
    const setupItems = [];
    this.model = this.model.filter(item => {
      if (!setupGroups.has(this.menuLabel(item.label).toLowerCase())) return true;
      setupItems.push(...(item.items || []));
      return false;
    });
    if (setupItems.length) {
      const seen = new Set();
      this.model.push({
        label: 'Settings',
        icon: 'pi pi-cog',
        items: setupItems.filter(item => {
          const key = JSON.stringify(item.routerLink);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
      });
    }
    this.model = this.model.map(item => {
      if (!item.items) return item;
      const group = this.menuLabel(item.label).toLowerCase();
      const permission = group.includes('report') ? 'reports' : group.includes('agent') || group === 'credit accounts' ? 'accounts' : null;
      return {
        ...item,
        items: item.items.filter(child => (!permission || this.token.can(permission)) && this.token.canAccessRoute(child.routerLink?.[0] || ''))
      };
    }).filter(item => item.items ? item.items.length : this.token.canAccessRoute(item.routerLink?.[0] || ''));
    if (this.token.isSubAdmin() && this.token.can('team')) this.model.push({
      label: 'Team',
      icon: 'pi pi-users',
      routerLink: ['/branch-staff']
    });
    // profile data
    this.id = this.activeroute.snapshot.params['id'];
    this.api.GetProfileData().subscribe(res => {
      this.data = res;
    });
  }
  onKeydown(event) {
    const nodeElement = event.target;
    if (event.code === 'Enter' || event.code === 'Space') {
      nodeElement.click();
      event.preventDefault();
    }
  }
  static {
    this.ɵfac = function HeaderComponent_Factory(t) {
      return new (t || HeaderComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_4__.LogisticsApi));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
      type: HeaderComponent,
      selectors: [["app-header"]],
      hostBindings: function HeaderComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_click_HostBindingHandler($event) {
            return ctx.outsideClick($event);
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresolveDocument"]);
        }
      },
      inputs: {
        pickupWalletBranch: "pickupWalletBranch"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵNgOnChangesFeature"], _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵStandaloneFeature"]],
      decls: 25,
      vars: 17,
      consts: [[1, "workspace-header", 3, "keydown.escape"], [1, "workspace-bar"], ["aria-label", "Company home", 1, "brand-link", 3, "routerLink", "click"], [3, "text", "letters", "compact", 4, "ngIf", "ngIfElse"], ["productBrand", ""], ["id", "workspace-navigation", "aria-label", "Main navigation", 1, "compact-navigation"], [1, "navigation-list"], ["class", "navigation-item", 3, "group-active", 4, "ngFor", "ngForOf"], [1, "header-tools"], ["class", "branch-label", 4, "ngIf"], ["class", "branch-wallet", 4, "ngIf"], [1, "profile-area"], ["type", "button", "aria-controls", "profile-menu", "aria-label", "Open account menu", 1, "profile-trigger", 3, "click"], ["aria-hidden", "true", 1, "user-avatar"], [1, "account-name"], ["aria-hidden", "true", 1, "pi", "pi-angle-down"], ["class", "profile-menu", "id", "profile-menu", 4, "ngIf"], ["type", "button", "aria-controls", "workspace-navigation", 1, "mobile-toggle", 3, "click"], ["aria-hidden", "true"], [3, "text", "letters", "compact"], [1, "product-symbol"], [1, "navigation-item"], ["class", "navigation-link", 3, "routerLink", "fragment", "active", "click", 4, "ngIf"], ["type", "button", "class", "navigation-link", 3, "expanded", "click", 4, "ngIf"], ["class", "navigation-dropdown", 3, "id", 4, "ngIf"], [1, "navigation-link", 3, "routerLink", "fragment", "click"], ["type", "button", 1, "navigation-link", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-angle-down", "chevron"], [1, "navigation-dropdown", 3, "id"], [1, "dropdown-caption"], ["routerLinkActive", "selected", 3, "routerLink", "click", 4, "ngFor", "ngForOf"], ["routerLinkActive", "selected", 3, "routerLink", "click"], ["aria-hidden", "true", 1, "pi", "pi-arrow-up-right"], [1, "branch-label"], ["aria-hidden", "true", 1, "pi", "pi-map-marker"], [1, "branch-wallet"], ["id", "profile-menu", 1, "profile-menu"], [1, "profile-summary"], [4, "ngIf"], [3, "routerLink", "click", 4, "ngIf"], ["type", "button", 3, "click"], ["aria-hidden", "true", 1, "pi", "pi-sign-out"], [3, "routerLink", "click"], ["aria-hidden", "true", 1, "pi", "pi-user"]],
      template: function HeaderComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("keydown.escape", function HeaderComponent_Template_header_keydown_escape_0_listener() {
            return ctx.closeMenus();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 1)(2, "a", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_Template_a_click_2_listener() {
            return ctx.closeMenus();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, HeaderComponent_app_company_logo_3_Template, 1, 3, "app-company-logo", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, HeaderComponent_ng_template_4_Template, 4, 0, "ng-template", null, 4, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplateRefExtractor"]);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "nav", 5)(7, "ul", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](8, HeaderComponent_li_8_Template, 4, 5, "li", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "div", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](10, HeaderComponent_span_10_Template, 4, 1, "span", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](11, HeaderComponent_span_11_Template, 3, 4, "span", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](12, "div", 11)(13, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_13_listener() {
            return ctx.toggleProfile();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](14, "span", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](16, "uppercase");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "span", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](18);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](19, "i", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](20, HeaderComponent_div_20_Template, 11, 4, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](21, "button", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function HeaderComponent_Template_button_click_21_listener() {
            return ctx.toggleMobile();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](23, "Menu");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](24, "i", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵreference"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("routerLink", ctx.homeRoute);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.data == null ? null : ctx.data.companyId)("ngIfElse", _r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("mobile-open", ctx.mobileOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx.model);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.visibleBranchName);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.branchWalletPaise !== null);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-expanded", ctx.profileOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](16, 15, ((ctx.data == null ? null : ctx.data.name) || (ctx.data == null ? null : ctx.data.username) || "U").slice(0, 1)));
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"]((ctx.data == null ? null : ctx.data.name) || (ctx.data == null ? null : ctx.data.username) || "Account");
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.profileOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-expanded", ctx.mobileOpen);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassMap"](ctx.mobileOpen ? "pi pi-times" : "pi pi-bars");
        }
      },
      dependencies: [_shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_1__.CompanyLogoComponent, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.UpperCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CurrencyPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLink, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLinkActive],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n@media print {\n  [_nghost-%COMP%] {\n    display: none !important;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9oZWFkZXIvaGVhZGVyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQU0sY0FBQTtBQUVOOztBQUZvQjtFQUFhO0lBQU0sd0JBQUE7RUFPckM7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0e2Rpc3BsYXk6YmxvY2t9QG1lZGlhIHByaW50ezpob3N0e2Rpc3BsYXk6bm9uZSFpbXBvcnRhbnR9fVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 4193:
/*!****************************************************!*\
  !*** ./src/app/logistics/logistics-api.service.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LogisticsApi: () => (/* binding */ LogisticsApi)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 56196);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _service_token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../service/token.service */ 37074);







class LogisticsApi {
  constructor(http, token, zone) {
    this.http = http;
    this.token = token;
    this.zone = zone;
    this.base = src_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.baseUrl.replace(/\/+$/, '');
  }
  headers(extra = {}) {
    return new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders({
      Authorization: 'Bearer ' + this.token.getToken(),
      ...extra
    });
  }
  get(path, params = {}) {
    let query = new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== '' && v !== null && v !== undefined) query = query.set(k, String(v));
    });
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.firstValueFrom)(this.http.get(this.base + path, {
      headers: this.headers(),
      params: query
    }));
  }
  post(path, body = {}, key) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.firstValueFrom)(this.http.post(this.base + path, body, {
      headers: this.headers(key ? {
        'Idempotency-Key': key
      } : {})
    }));
  }
  patch(path, body) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.firstValueFrom)(this.http.patch(this.base + path, body, {
      headers: this.headers()
    }));
  }
  context() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const context = yield _this.get('/workspace/context');
      if (context.user?.role) _this.token.saveUser({
        ..._this.token.getUser(),
        role: context.user.role,
        permissions: context.user.permissions
      });
      return context;
    })();
  }
  error(error) {
    return error?.error?.message || error?.message || 'Request failed. Please try again.';
  }
  document(bookingId, document) {
    var _this2 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const blob = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.firstValueFrom)(_this2.http.get(_this2.base + '/workspace/bookings/' + bookingId + '/documents/' + document._id, {
        headers: _this2.headers(),
        responseType: 'blob'
      }));
      const url = URL.createObjectURL(blob);
      const a = window.document.createElement('a');
      a.href = url;
      a.download = document.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    })();
  }
  loadCheckout() {
    if (window.Razorpay) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        reject(Error('Checkout could not load. Please retry.'));
      };
      document.head.appendChild(script);
    });
  }
  pay(purpose, providerKey) {
    var _this3 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.loadCheckout();
      const order = yield _this3.post('/billing/orders', {
        purpose,
        providerKey
      });
      const result = yield new Promise((resolve, reject) => {
        const checkout = new window.Razorpay({
          key: order.keyId,
          order_id: order.orderId,
          amount: order.amount,
          currency: order.currency,
          name: 'Ciyash',
          description: purpose === 'service' ? 'Company courier service enablement' : 'Monthly unlimited bookings',
          handler: r => _this3.zone.run(() => resolve(r)),
          modal: {
            ondismiss: () => _this3.zone.run(() => reject(Error('Checkout closed. If charged, check the payment history before paying again.')))
          }
        });
        checkout.on('payment.failed', () => _this3.zone.run(() => reject(Error('Payment was not confirmed. Check payment status before another attempt.'))));
        checkout.open();
      });
      return _this3.post('/billing/verify', result);
    })();
  }
  static {
    this.ɵfac = function LogisticsApi_Factory(t) {
      return new (t || LogisticsApi)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_service_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.NgZone));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
      token: LogisticsApi,
      factory: LogisticsApi.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 14812:
/*!***************************************************************!*\
  !*** ./src/app/shared/company-logo/company-logo.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompanyLogoComponent: () => (/* binding */ CompanyLogoComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);

class CompanyLogoComponent {
  constructor() {
    this.text = '';
    this.letters = '';
    this.compact = false;
  }
  get label() {
    return this.text?.trim() || 'Your Company';
  }
  get initials() {
    if (/^[a-z]{2}$/i.test(this.letters?.trim() || '')) return this.letters.trim().toUpperCase();
    const words = this.label.match(/\p{L}+/gu) || ['CN'];
    const initials = words.length > 1 ? Array.from(words[0])[0] + Array.from(words[1])[0] : Array.from(words[0]).slice(0, 2).join('');
    return (initials.length === 1 ? initials + initials : initials).toUpperCase();
  }
  get palette() {
    return ['#153b70', '#35ccb1'];
  }
  static {
    this.ɵfac = function CompanyLogoComponent_Factory(t) {
      return new (t || CompanyLogoComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: CompanyLogoComponent,
      selectors: [["app-company-logo"]],
      inputs: {
        text: "text",
        letters: "letters",
        compact: "compact"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 12,
      vars: 9,
      consts: [["role", "img", 1, "wordmark"], ["aria-hidden", "true", 1, "monogram"], [1, "letters"], ["viewBox", "0 0 24 24", "fill", "none", 1, "arrow"], ["d", "M4 12h15m-6-6 6 6-6 6", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "type"], [1, "rule"]],
      template: function CompanyLogoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "span", 1)(2, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "svg", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "path", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceHTML"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span", 5)(7, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "MOVE FORWARD. TOGETHER.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("--brand", ctx.palette[0])("--accent", ctx.palette[1]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("compact", ctx.compact);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", ctx.label + " logo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.label);
        }
      },
      styles: [".wordmark.compact[_ngcontent-%COMP%] {\n  padding: 0;\n  gap: 10px;\n  max-width: 230px;\n}\n\n.compact[_ngcontent-%COMP%]   .monogram[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px 11px 11px 3px;\n  box-shadow: none;\n}\n\n.compact[_ngcontent-%COMP%]   .letters[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n\n.compact[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  top: 1px;\n  right: 3px;\n}\n\n.compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  letter-spacing: 0;\n  color: inherit;\n}\n\n.compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  color: inherit;\n}\n\n.compact[_ngcontent-%COMP%]   .rule[_ngcontent-%COMP%], .compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: none;\n}\n\n[_nghost-%COMP%] {\n  display: block;\n  max-width: 100%;\n}\n\n.wordmark[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  max-width: 390px;\n  margin: 0 auto;\n  text-align: left;\n  padding: 14px 0;\n}\n\n.monogram[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 70px;\n  height: 70px;\n  border-radius: 20px 20px 20px 5px;\n  background: var(--brand);\n  color: white;\n  box-shadow: 5px 5px 0 color-mix(in srgb, var(--accent) 25%, transparent);\n}\n\n.letters[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: 27px;\n  font-weight: 800;\n  letter-spacing: -1px;\n  transform: translateY(3px);\n}\n\n.arrow[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8px;\n  top: 4px;\n  width: 23px;\n  height: 23px;\n  color: var(--accent);\n}\n\n.type[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.type[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: clamp(22px, 3vw, 31px);\n  font-weight: 800;\n  letter-spacing: -1px;\n  line-height: 1.12;\n  color: var(--brand);\n  overflow-wrap: anywhere;\n}\n\n.rule[_ngcontent-%COMP%] {\n  height: 3px;\n  width: 38px;\n  background: var(--accent);\n  border-radius: 3px;\n}\n\n.type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: 8px;\n  letter-spacing: 1.5px;\n  line-height: 1.5;\n  font-weight: 700;\n  color: #64748b;\n}\n\n@media (max-width: 420px) {\n  .wordmark[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .monogram[_ngcontent-%COMP%] {\n    width: 58px;\n    height: 58px;\n    border-radius: 16px 16px 16px 4px;\n  }\n  .letters[_ngcontent-%COMP%] {\n    font-size: 23px;\n  }\n  .type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 7px;\n    letter-spacing: 1px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBhbnktbG9nby9jb21wYW55LWxvZ28uY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQWtCLFVBQUE7RUFBVSxTQUFBO0VBQVMsZ0JBQUE7QUFJckM7O0FBSnFEO0VBQW1CLFdBQUE7RUFBVyxZQUFBO0VBQVksaUNBQUE7RUFBaUMsZ0JBQUE7QUFXaEk7O0FBWGdKO0VBQWtCLGVBQUE7QUFlbEs7O0FBZmlMO0VBQWdCLFdBQUE7RUFBVyxZQUFBO0VBQVksUUFBQTtFQUFRLFVBQUE7QUFzQmhPOztBQXRCME87RUFBc0IsZUFBQTtFQUFlLGlCQUFBO0VBQWlCLGNBQUE7QUE0QmhTOztBQTVCOFM7RUFBZSxjQUFBO0FBZ0M3VDs7QUFoQzJVO0VBQW9DLGFBQUE7QUFvQy9XOztBQXBDNFg7RUFBTSxjQUFBO0VBQWMsZUFBQTtBQXlDaFo7O0FBekMrWjtFQUFVLGFBQUE7RUFBYSxtQkFBQTtFQUFtQixTQUFBO0VBQVMsZ0JBQUE7RUFBZ0IsY0FBQTtFQUFjLGdCQUFBO0VBQWdCLGVBQUE7QUFtRGhnQjs7QUFuRCtnQjtFQUFVLGtCQUFBO0VBQWtCLGFBQUE7RUFBYSxtQkFBQTtFQUFtQix1QkFBQTtFQUF1QixjQUFBO0VBQWMsV0FBQTtFQUFXLFlBQUE7RUFBWSxpQ0FBQTtFQUFpQyx3QkFBQTtFQUF3QixZQUFBO0VBQVksd0VBQUE7QUFpRTVzQjs7QUFqRWt4QjtFQUFTLDhCQUFBO0VBQTZCLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixvQkFBQTtFQUFvQiwwQkFBQTtBQXlFMzJCOztBQXpFcTRCO0VBQU8sa0JBQUE7RUFBa0IsVUFBQTtFQUFVLFFBQUE7RUFBUSxXQUFBO0VBQVcsWUFBQTtFQUFZLG9CQUFBO0FBa0Z2OEI7O0FBbEYyOUI7RUFBTSxZQUFBO0VBQVksYUFBQTtFQUFhLHNCQUFBO0VBQXNCLFFBQUE7QUF5RmhoQzs7QUF6RndoQztFQUFhLDhCQUFBO0VBQTZCLGlDQUFBO0VBQStCLGdCQUFBO0VBQWdCLG9CQUFBO0VBQW9CLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLHVCQUFBO0FBbUd6cUM7O0FBbkdnc0M7RUFBTSxXQUFBO0VBQVcsV0FBQTtFQUFXLHlCQUFBO0VBQXlCLGtCQUFBO0FBMEdydkM7O0FBMUd1d0M7RUFBWSw4QkFBQTtFQUE2QixjQUFBO0VBQWMscUJBQUE7RUFBcUIsZ0JBQUE7RUFBZ0IsZ0JBQUE7RUFBZ0IsY0FBQTtBQW1IbjNDOztBQW5IaTRDO0VBQXdCO0lBQVUsU0FBQTtFQXdIajZDO0VBeEgwNkM7SUFBVSxXQUFBO0lBQVcsWUFBQTtJQUFZLGlDQUFBO0VBNkgzOEM7RUE3SDQrQztJQUFTLGVBQUE7RUFnSXIvQztFQWhJb2dEO0lBQVksY0FBQTtJQUFjLG1CQUFBO0VBb0k5aEQ7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIi53b3JkbWFyay5jb21wYWN0e3BhZGRpbmc6MDtnYXA6MTBweDttYXgtd2lkdGg6MjMwcHh9LmNvbXBhY3QgLm1vbm9ncmFte3dpZHRoOjM4cHg7aGVpZ2h0OjM4cHg7Ym9yZGVyLXJhZGl1czoxMXB4IDExcHggMTFweCAzcHg7Ym94LXNoYWRvdzpub25lfS5jb21wYWN0IC5sZXR0ZXJze2ZvbnQtc2l6ZToxNnB4fS5jb21wYWN0IC5hcnJvd3t3aWR0aDoxNHB4O2hlaWdodDoxNHB4O3RvcDoxcHg7cmlnaHQ6M3B4fS5jb21wYWN0IC50eXBlIHN0cm9uZ3tmb250LXNpemU6MTVweDtsZXR0ZXItc3BhY2luZzowO2NvbG9yOmluaGVyaXR9LmNvbXBhY3QgLnR5cGV7Y29sb3I6aW5oZXJpdH0uY29tcGFjdCAucnVsZSwuY29tcGFjdCAudHlwZSBzbWFsbHtkaXNwbGF5Om5vbmV9Omhvc3R7ZGlzcGxheTpibG9jazttYXgtd2lkdGg6MTAwJX0ud29yZG1hcmt7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTZweDttYXgtd2lkdGg6MzkwcHg7bWFyZ2luOjAgYXV0bzt0ZXh0LWFsaWduOmxlZnQ7cGFkZGluZzoxNHB4IDB9Lm1vbm9ncmFte3Bvc2l0aW9uOnJlbGF0aXZlO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtmbGV4LXNocmluazowO3dpZHRoOjcwcHg7aGVpZ2h0OjcwcHg7Ym9yZGVyLXJhZGl1czoyMHB4IDIwcHggMjBweCA1cHg7YmFja2dyb3VuZDp2YXIoLS1icmFuZCk7Y29sb3I6d2hpdGU7Ym94LXNoYWRvdzo1cHggNXB4IDAgY29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tYWNjZW50KSAyNSUsdHJhbnNwYXJlbnQpfS5sZXR0ZXJze2ZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWY7Zm9udC1zaXplOjI3cHg7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi0xcHg7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoM3B4KX0uYXJyb3d7cG9zaXRpb246YWJzb2x1dGU7cmlnaHQ6OHB4O3RvcDo0cHg7d2lkdGg6MjNweDtoZWlnaHQ6MjNweDtjb2xvcjp2YXIoLS1hY2NlbnQpfS50eXBle21pbi13aWR0aDowO2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47Z2FwOjhweH0udHlwZSBzdHJvbmd7Zm9udC1mYW1pbHk6QXJpYWwsc2Fucy1zZXJpZjtmb250LXNpemU6Y2xhbXAoMjJweCwzdncsMzFweCk7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi0xcHg7bGluZS1oZWlnaHQ6MS4xMjtjb2xvcjp2YXIoLS1icmFuZCk7b3ZlcmZsb3ctd3JhcDphbnl3aGVyZX0ucnVsZXtoZWlnaHQ6M3B4O3dpZHRoOjM4cHg7YmFja2dyb3VuZDp2YXIoLS1hY2NlbnQpO2JvcmRlci1yYWRpdXM6M3B4fS50eXBlIHNtYWxse2ZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWY7Zm9udC1zaXplOjhweDtsZXR0ZXItc3BhY2luZzoxLjVweDtsaW5lLWhlaWdodDoxLjU7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiM2NDc0OGJ9QG1lZGlhKG1heC13aWR0aDo0MjBweCl7LndvcmRtYXJre2dhcDoxMnB4fS5tb25vZ3JhbXt3aWR0aDo1OHB4O2hlaWdodDo1OHB4O2JvcmRlci1yYWRpdXM6MTZweCAxNnB4IDE2cHggNHB4fS5sZXR0ZXJze2ZvbnQtc2l6ZToyM3B4fS50eXBlIHNtYWxse2ZvbnQtc2l6ZTo3cHg7bGV0dGVyLXNwYWNpbmc6MXB4fX0iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ }),

/***/ 56196:
/*!***************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/firstValueFrom.js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   firstValueFrom: () => (/* binding */ firstValueFrom)
/* harmony export */ });
/* harmony import */ var _util_EmptyError__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./util/EmptyError */ 93335);
/* harmony import */ var _Subscriber__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Subscriber */ 89285);


function firstValueFrom(source, config) {
  const hasConfig = typeof config === 'object';
  return new Promise((resolve, reject) => {
    const subscriber = new _Subscriber__WEBPACK_IMPORTED_MODULE_0__.SafeSubscriber({
      next: value => {
        resolve(value);
        subscriber.unsubscribe();
      },
      error: reject,
      complete: () => {
        if (hasConfig) {
          resolve(config.defaultValue);
        } else {
          reject(new _util_EmptyError__WEBPACK_IMPORTED_MODULE_1__.EmptyError());
        }
      }
    });
    source.subscribe(subscriber);
  });
}

/***/ })

}]);
//# sourceMappingURL=default-src_app_USER_header_header_component_ts.js.map