"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_USER_company-login_company-login_component_ts"],{

/***/ 30554:
/*!***************************************************************!*\
  !*** ./src/app/USER/company-login/company-login.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompanyLoginComponent: () => (/* binding */ CompanyLoginComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/service/auth.service */ 37355);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/service/token.service */ 37074);










function CompanyLoginComponent_p_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.successMessage);
  }
}
function CompanyLoginComponent_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.errorMessage);
  }
}
//
class CompanyLoginComponent {
  constructor(fb, route, api, router, token) {
    this.fb = fb;
    this.route = route;
    this.api = api;
    this.router = router;
    this.token = token;
    this.errorMessage = '';
    this.submitting = false;
    this.successMessage = '';
  }
  ngOnInit() {
    if (this.route.snapshot.queryParamMap.get('registered')) this.successMessage = 'Company registered. Sign in to set up your company and create a Company Admin.';
    this.loginForm = this.fb.group({
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.email]],
      password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
    });
  }
  CompanyLogin() {
    if (this.submitting) return;
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      return;
    }
    this.errorMessage = '';
    this.submitting = true;
    const payload = this.loginForm.value;
    this.api.Companylogin(payload).subscribe({
      next: res => {
        this.submitting = false;
        this.token.saveToken(res.token);
        this.token.saveUser({
          role: 'company_admin',
          accountType: 'company',
          permissions: res.permissions,
          company: res.company
        });
        this.router.navigate(['/create-admin']);
      },
      error: err => {
        this.submitting = false;
        this.errorMessage = err?.error?.message || 'Login failed. Please try again.';
      }
    });
  }
  static {
    this.ɵfac = function CompanyLoginComponent_Factory(t) {
      return new (t || CompanyLoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_service_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: CompanyLoginComponent,
      selectors: [["app-company-login"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 26,
      vars: 5,
      consts: [[1, "login-container"], ["src", "assets/dashboard/loginback.jpg", "alt", "", 1, "background-image"], [1, "loginBox"], ["src", "assets/tittlelogo.svg", "alt", "CargoNest", 1, "tenant-logo"], [1, "intro"], ["role", "status", 4, "ngIf"], ["role", "alert", "class", "text-danger", 4, "ngIf"], [3, "formGroup", "ngSubmit"], ["for", "company-email"], ["id", "company-email", "type", "email", "formControlName", "email", "autocomplete", "username"], ["for", "company-password"], ["id", "company-password", "type", "password", "formControlName", "password", "autocomplete", "current-password"], ["type", "submit", 3, "disabled"], ["routerLink", "/signup"], ["routerLink", "/login"], ["role", "status"], ["role", "alert", 1, "text-danger"]],
      template: function CompanyLoginComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "img", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "img", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Company login");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Manage your company subscription, logo, branches and admin accounts.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "p", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, "Use the email and password you registered your company with.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, CompanyLoginComponent_p_10_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, CompanyLoginComponent_p_11_Template, 2, 1, "p", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "form", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function CompanyLoginComponent_Template_form_ngSubmit_12_listener() {
            return ctx.CompanyLogin();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](15, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "label", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](17, "Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](18, "input", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "p")(22, "a", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, "Register your company");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "a", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25, "Admin / Staff login");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.successMessage);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.errorMessage);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.loginForm);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx.loginForm.invalid || ctx.submitting);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.submitting ? "Signing in\u2026" : "Sign in");
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLink],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: #f4f7fb;\n  color: #172c49;\n  font-family: Arial, sans-serif;\n}\n\n.login-container[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 20px;\n}\n\n.background-image[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.loginBox[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  padding: 40px;\n  background: white;\n  border: 1px solid #e5ebf3;\n  border-radius: 20px;\n  box-shadow: 0 16px 48px rgba(21, 49, 86, 0.0705882353);\n}\n\n.auth-logo[_ngcontent-%COMP%] {\n  display: block;\n  width: 224px;\n  height: 56px;\n  object-fit: contain;\n  margin: 0 auto 24px;\n}\n\nh2[_ngcontent-%COMP%] {\n  font-size: 27px;\n  font-weight: 700;\n  color: #153b70;\n  text-align: center;\n  margin: 0 0 12px;\n}\n\n.intro[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 14px;\n  color: #64748b;\n  line-height: 1.6;\n  margin-bottom: 28px;\n}\n\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin: 18px 0 8px;\n  color: #334155;\n  font-size: 13px;\n  font-weight: 600;\n}\n\ninput[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  width: 100%;\n  height: 48px;\n  padding: 0 14px;\n  border: 1px solid #cbd5e1;\n  border-radius: 9px;\n  color: #172c49;\n  font-size: 14px;\n  background: #fff;\n}\n\ninput[_ngcontent-%COMP%]:focus {\n  outline: 0;\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.0941176471);\n}\n\nbutton[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  margin-top: 26px;\n  background: #17477e;\n  color: #fff;\n  border: 0;\n  border-radius: 9px;\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\nbutton[_ngcontent-%COMP%]:hover {\n  background: #103763;\n}\n\nbutton[_ngcontent-%COMP%]:disabled {\n  background: #8097b3;\n  cursor: not-allowed;\n}\n\na[_ngcontent-%COMP%] {\n  color: #17477e;\n  text-decoration: none;\n  font-size: 13px;\n  font-weight: 600;\n}\n\na[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.loginBox[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:not(.intro) {\n  margin: 20px 0 12px;\n  font-size: 13px;\n  line-height: 1.6;\n}\n\n.loginBox[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {\n  display: block;\n  padding-top: 16px;\n  border-top: 1px solid #e8edf4;\n}\n\n[role=alert][_ngcontent-%COMP%] {\n  color: #b42318;\n  background: #fff1f0;\n  padding: 12px;\n  border-radius: 8px;\n}\n\n[role=status][_ngcontent-%COMP%] {\n  color: #166534;\n  background: #f0fdf4;\n  padding: 12px;\n  border-radius: 8px;\n}\n\n@media (max-width: 480px) {\n  .loginBox[_ngcontent-%COMP%] {\n    padding: 30px 24px;\n  }\n}\n.tenant-logo[_ngcontent-%COMP%] {\n  display: block;\n  width: 224px;\n  max-width: 100%;\n  height: 68px;\n  object-fit: contain;\n  margin: 0 auto 16px;\n}\n\n.tenant-initials[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 64px;\n  height: 64px;\n  background: #153b70;\n  color: #fff;\n  border-radius: 18px;\n  font-size: 26px;\n  font-weight: 700;\n  margin: 0 auto 16px;\n}\n\n.tenant-powered[_ngcontent-%COMP%] {\n  display: block;\n  color: #64748b;\n  font-size: 11px;\n  margin: 0 0 18px;\n}\n\n.company-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #334155;\n  margin-bottom: 10px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9jb21wYW55LWxvZ2luL2NvbXBhbnktbG9naW4uY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0E7RUFBUSxjQUFBO0VBQWUsa0JBQUE7RUFBbUIsbUJBQUE7RUFBb0IsY0FBQTtFQUFlLDhCQUFBO0FBSzdFOztBQUpBO0VBQW1CLGtCQUFBO0VBQW1CLGFBQUE7RUFBYyxtQkFBQTtFQUFvQix1QkFBQTtFQUF3QixrQkFBQTtBQVloRzs7QUFYQTtFQUFvQixhQUFBO0FBZXBCOztBQWRBO0VBQVksV0FBQTtFQUFZLGdCQUFBO0VBQWlCLGFBQUE7RUFBYyxpQkFBQTtFQUFrQix5QkFBQTtFQUEwQixtQkFBQTtFQUFvQixzREFBQTtBQXdCdkg7O0FBdkJBO0VBQWEsY0FBQTtFQUFlLFlBQUE7RUFBYSxZQUFBO0VBQWEsbUJBQUE7RUFBb0IsbUJBQUE7QUErQjFFOztBQTlCQTtFQUFLLGVBQUE7RUFBZ0IsZ0JBQUE7RUFBaUIsY0FBQTtFQUFlLGtCQUFBO0VBQW1CLGdCQUFBO0FBc0N4RTs7QUFyQ0E7RUFBUyxrQkFBQTtFQUFtQixlQUFBO0VBQWdCLGNBQUE7RUFBZSxnQkFBQTtFQUFpQixtQkFBQTtBQTZDNUU7O0FBNUNBO0VBQVEsY0FBQTtFQUFlLGtCQUFBO0VBQW1CLGNBQUE7RUFBZSxlQUFBO0VBQWdCLGdCQUFBO0FBb0R6RTs7QUFuREE7RUFBUSxzQkFBQTtFQUF1QixXQUFBO0VBQVksWUFBQTtFQUFhLGVBQUE7RUFBZ0IseUJBQUE7RUFBMEIsa0JBQUE7RUFBbUIsY0FBQTtFQUFlLGVBQUE7RUFBZ0IsZ0JBQUE7QUErRHBKOztBQTlEQTtFQUFjLFVBQUE7RUFBVyxxQkFBQTtFQUFzQixxREFBQTtBQW9FL0M7O0FBbkVBO0VBQVMsV0FBQTtFQUFZLGdCQUFBO0VBQWlCLGdCQUFBO0VBQWlCLG1CQUFBO0VBQW9CLFdBQUE7RUFBWSxTQUFBO0VBQVUsa0JBQUE7RUFBbUIsZUFBQTtFQUFnQixnQkFBQTtFQUFpQixlQUFBO0FBZ0ZySjs7QUEvRUE7RUFBYyxtQkFBQTtBQW1GZDs7QUFuRm1DO0VBQWtCLG1CQUFBO0VBQW9CLG1CQUFBO0FBd0Z6RTs7QUF2RkE7RUFBSSxjQUFBO0VBQWUscUJBQUE7RUFBc0IsZUFBQTtFQUFnQixnQkFBQTtBQThGekQ7O0FBOUY0RTtFQUFTLDBCQUFBO0FBa0dyRjs7QUFqR0E7RUFBMkIsbUJBQUE7RUFBb0IsZUFBQTtFQUFnQixnQkFBQTtBQXVHL0Q7O0FBdEdBO0VBQWUsY0FBQTtFQUFlLGlCQUFBO0VBQWtCLDZCQUFBO0FBNEdoRDs7QUEzR0E7RUFBZSxjQUFBO0VBQWUsbUJBQUE7RUFBb0IsYUFBQTtFQUFjLGtCQUFBO0FBa0hoRTs7QUFqSEE7RUFBZSxjQUFBO0VBQWUsbUJBQUE7RUFBb0IsYUFBQTtFQUFjLGtCQUFBO0FBd0hoRTs7QUF2SEE7RUFBMEI7SUFBVyxrQkFBQTtFQTRIbkM7QUFDRjtBQTNIQTtFQUFhLGNBQUE7RUFBYyxZQUFBO0VBQVksZUFBQTtFQUFlLFlBQUE7RUFBWSxtQkFBQTtFQUFtQixtQkFBQTtBQW1JckY7O0FBbkl3RztFQUFpQixhQUFBO0VBQWEsbUJBQUE7RUFBbUIsdUJBQUE7RUFBdUIsV0FBQTtFQUFXLFlBQUE7RUFBWSxtQkFBQTtFQUFtQixXQUFBO0VBQVcsbUJBQUE7RUFBbUIsZUFBQTtFQUFlLGdCQUFBO0VBQWdCLG1CQUFBO0FBaUp2Ujs7QUFqSjBTO0VBQWdCLGNBQUE7RUFBYyxjQUFBO0VBQWMsZUFBQTtFQUFlLGdCQUFBO0FBd0pyVzs7QUF4SnFYO0VBQWMsZUFBQTtFQUFlLGdCQUFBO0VBQWdCLGNBQUE7RUFBYyxtQkFBQTtBQStKaGIiLCJzb3VyY2VzQ29udGVudCI6WyJcbjpob3N0IHsgZGlzcGxheTpibG9jazsgbWluLWhlaWdodDoxMDBkdmg7IGJhY2tncm91bmQ6I2Y0ZjdmYjsgY29sb3I6IzE3MmM0OTsgZm9udC1mYW1pbHk6QXJpYWwsc2Fucy1zZXJpZjsgfVxuLmxvZ2luLWNvbnRhaW5lciB7IG1pbi1oZWlnaHQ6MTAwZHZoOyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsganVzdGlmeS1jb250ZW50OmNlbnRlcjsgcGFkZGluZzozMnB4IDIwcHg7IH1cbi5iYWNrZ3JvdW5kLWltYWdlIHsgZGlzcGxheTpub25lOyB9XG4ubG9naW5Cb3ggeyB3aWR0aDoxMDAlOyBtYXgtd2lkdGg6NDQwcHg7IHBhZGRpbmc6NDBweDsgYmFja2dyb3VuZDp3aGl0ZTsgYm9yZGVyOjFweCBzb2xpZCAjZTVlYmYzOyBib3JkZXItcmFkaXVzOjIwcHg7IGJveC1zaGFkb3c6MCAxNnB4IDQ4cHggIzE1MzE1NjEyOyB9XG4uYXV0aC1sb2dvIHsgZGlzcGxheTpibG9jazsgd2lkdGg6MjI0cHg7IGhlaWdodDo1NnB4OyBvYmplY3QtZml0OmNvbnRhaW47IG1hcmdpbjowIGF1dG8gMjRweDsgfVxuaDIgeyBmb250LXNpemU6MjdweDsgZm9udC13ZWlnaHQ6NzAwOyBjb2xvcjojMTUzYjcwOyB0ZXh0LWFsaWduOmNlbnRlcjsgbWFyZ2luOjAgMCAxMnB4OyB9XG4uaW50cm8geyB0ZXh0LWFsaWduOmNlbnRlcjsgZm9udC1zaXplOjE0cHg7IGNvbG9yOiM2NDc0OGI7IGxpbmUtaGVpZ2h0OjEuNjsgbWFyZ2luLWJvdHRvbToyOHB4OyB9XG5sYWJlbCB7IGRpc3BsYXk6YmxvY2s7IG1hcmdpbjoxOHB4IDAgOHB4OyBjb2xvcjojMzM0MTU1OyBmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NjAwOyB9XG5pbnB1dCB7IGJveC1zaXppbmc6Ym9yZGVyLWJveDsgd2lkdGg6MTAwJTsgaGVpZ2h0OjQ4cHg7IHBhZGRpbmc6MCAxNHB4OyBib3JkZXI6MXB4IHNvbGlkICNjYmQ1ZTE7IGJvcmRlci1yYWRpdXM6OXB4OyBjb2xvcjojMTcyYzQ5OyBmb250LXNpemU6MTRweDsgYmFja2dyb3VuZDojZmZmOyB9XG5pbnB1dDpmb2N1cyB7IG91dGxpbmU6MDsgYm9yZGVyLWNvbG9yOiMyNTYzZWI7IGJveC1zaGFkb3c6MCAwIDAgM3B4ICMyNTYzZWIxODsgfVxuYnV0dG9uIHsgd2lkdGg6MTAwJTsgbWluLWhlaWdodDo0OHB4OyBtYXJnaW4tdG9wOjI2cHg7IGJhY2tncm91bmQ6IzE3NDc3ZTsgY29sb3I6I2ZmZjsgYm9yZGVyOjA7IGJvcmRlci1yYWRpdXM6OXB4OyBmb250LXNpemU6MTRweDsgZm9udC13ZWlnaHQ6NzAwOyBjdXJzb3I6cG9pbnRlcjsgfVxuYnV0dG9uOmhvdmVyIHtiYWNrZ3JvdW5kOiMxMDM3NjM7fSBidXR0b246ZGlzYWJsZWQgeyBiYWNrZ3JvdW5kOiM4MDk3YjM7IGN1cnNvcjpub3QtYWxsb3dlZDsgfVxuYSB7IGNvbG9yOiMxNzQ3N2U7IHRleHQtZGVjb3JhdGlvbjpub25lOyBmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NjAwOyB9IGE6aG92ZXIge3RleHQtZGVjb3JhdGlvbjp1bmRlcmxpbmU7fVxuLmxvZ2luQm94ID4gcDpub3QoLmludHJvKSB7bWFyZ2luOjIwcHggMCAxMnB4OyBmb250LXNpemU6MTNweDsgbGluZS1oZWlnaHQ6MS42O31cbi5sb2dpbkJveCA+IGEge2Rpc3BsYXk6YmxvY2s7IHBhZGRpbmctdG9wOjE2cHg7IGJvcmRlci10b3A6MXB4IHNvbGlkICNlOGVkZjQ7fVxuW3JvbGU9YWxlcnRdIHsgY29sb3I6I2I0MjMxODsgYmFja2dyb3VuZDojZmZmMWYwOyBwYWRkaW5nOjEycHg7IGJvcmRlci1yYWRpdXM6OHB4OyB9XG5bcm9sZT1zdGF0dXNdIHtjb2xvcjojMTY2NTM0OyBiYWNrZ3JvdW5kOiNmMGZkZjQ7IHBhZGRpbmc6MTJweDsgYm9yZGVyLXJhZGl1czo4cHg7fVxuQG1lZGlhKG1heC13aWR0aDo0ODBweCkgeyAubG9naW5Cb3gge3BhZGRpbmc6MzBweCAyNHB4O30gfVxuXG4udGVuYW50LWxvZ297ZGlzcGxheTpibG9jazt3aWR0aDoyMjRweDttYXgtd2lkdGg6MTAwJTtoZWlnaHQ6NjhweDtvYmplY3QtZml0OmNvbnRhaW47bWFyZ2luOjAgYXV0byAxNnB4fS50ZW5hbnQtaW5pdGlhbHN7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO3dpZHRoOjY0cHg7aGVpZ2h0OjY0cHg7YmFja2dyb3VuZDojMTUzYjcwO2NvbG9yOiNmZmY7Ym9yZGVyLXJhZGl1czoxOHB4O2ZvbnQtc2l6ZToyNnB4O2ZvbnQtd2VpZ2h0OjcwMDttYXJnaW46MCBhdXRvIDE2cHh9LnRlbmFudC1wb3dlcmVke2Rpc3BsYXk6YmxvY2s7Y29sb3I6IzY0NzQ4Yjtmb250LXNpemU6MTFweDttYXJnaW46MCAwIDE4cHh9LmNvbXBhbnktbmFtZXtmb250LXNpemU6MTVweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzMzNDE1NTttYXJnaW4tYm90dG9tOjEwcHh9XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_USER_company-login_company-login_component_ts.js.map