var app = angular.module('userApp', []);

app.controller('UserCtrl', function ($scope, $http) {

    var API_URL = "http://127.0.0.1:8000/user/";

    // GET all users
    $scope.loadUsers = function () {
        $http.get(API_URL)
            .then(function (res) {
                $scope.users = res.data;
                console.log('Loaded users:', res.data);
            }, function (err) {
                console.error('Error loading users:', err);
                $scope.users = [];
            });
    };

    // POST or PUT
    $scope.saveUser = function () {
        if ($scope.user && $scope.user.id) {
            // PUT
            $http.put(API_URL + $scope.user.id + "/", $scope.user)
                .then(function () {
                    $scope.loadUsers();
                    $scope.user = {};
                }, function (err) {
                    console.error('Error updating user:', err);
                });
        } else {
            // POST
            $http.post(API_URL, $scope.user)
                .then(function () {
                    $scope.loadUsers();
                    $scope.user = {};
                }, function (err) {
                    console.error('Error creating user:', err);
                });
        }
    };

    // Edit
    $scope.editUser = function (user) {
        $scope.user = angular.copy(user);
    };

    // DELETE
    $scope.deleteUser = function (id) {
        $http.delete(API_URL + id + "/")
            .then(function () {
                $scope.loadUsers();
            }, function (err) {
                console.error('Error deleting user:', err);
            });
    };

    // Initial load
    $scope.loadUsers();
});

app.controller('CustomerCtrl', function ($scope, $http) {
    var API_URL = "http://127.0.0.1:8000/customer/";

    $scope.loadCustomers = function () {
        $http.get(API_URL)
            .then(function (res) {
                $scope.customers = res.data;
                console.log('Loaded customers:', res.data);
            }, function (err) {
                console.error('Error loading customers:', err);
                $scope.customers = [];
            });
    };

    $scope.saveCustomer = function () {
        if ($scope.customer && $scope.customer.id) {
            $http.put(API_URL + $scope.customer.id + "/", $scope.customer)
                .then(function () {
                    $scope.loadCustomers();
                    $scope.customer = {};
                }, function (err) {
                    console.error('Error updating customer:', err);
                });
        } else {
            $http.post(API_URL, $scope.customer)
                .then(function () {
                    $scope.loadCustomers();
                    $scope.customer = {};
                }, function (err) {
                    console.error('Error creating customer:', err);
                });
        }
    };

    $scope.editCustomer = function (c) {
        $scope.customer = angular.copy(c);
    };

    $scope.deleteCustomer = function (id) {
        $http.delete(API_URL + id + "/")
            .then(function () {
                $scope.loadCustomers();
            }, function (err) {
                console.error('Error deleting customer:', err);
            });
    };

    $scope.loadCustomers();
});

app.controller('PlanCtrl', function ($scope, $http) {
    var API_URL = "http://127.0.0.1:8000/plan/";

    $scope.loadPlans = function () {
        $http.get(API_URL)
            .then(function (res) {
                $scope.plans = res.data;
                console.log('Loaded plans:', res.data);
            }, function (err) {
                console.error('Error loading plans:', err);
                $scope.plans = [];
            });
    };

    $scope.savePlan = function () {
        if ($scope.plan && $scope.plan.id) {
            $http.put(API_URL + $scope.plan.id + "/", $scope.plan)
                .then(function () {
                    $scope.loadPlans();
                    $scope.plan = {};
                }, function (err) {
                    console.error('Error updating plan:', err);
                });
        } else {
            $http.post(API_URL, $scope.plan)
                .then(function () {
                    $scope.loadPlans();
                    $scope.plan = {};
                }, function (err) {
                    console.error('Error creating plan:', err);
                });
        }
    };

    $scope.editPlan = function (p) {
        $scope.plan = angular.copy(p);
    };

    $scope.deletePlan = function (id) {
        $http.delete(API_URL + id + "/")
            .then(function () {
                $scope.loadPlans();
            }, function (err) {
                console.error('Error deleting plan:', err);
            });
    };

    $scope.loadPlans();
});

app.controller('RecipeCtrl', function ($scope, $http) {
    var API_URL = "http://127.0.0.1:8000/recipe/";

    $scope.loadRecipes = function () {
        $http.get(API_URL)
            .then(function (res) {
                $scope.recipes = res.data;
                console.log('Loaded recipes:', res.data);
            }, function (err) {
                console.error('Error loading recipes:', err);
                $scope.recipes = [];
            });
    };

    $scope.saveRecipe = function () {
        if ($scope.recipe && $scope.recipe.id) {
            $http.put(API_URL + $scope.recipe.id + "/", $scope.recipe)
                .then(function () {
                    $scope.loadRecipes();
                    $scope.recipe = {};
                }, function (err) {
                    console.error('Error updating recipe:', err);
                });
        } else {
            $http.post(API_URL, $scope.recipe)
                .then(function () {
                    $scope.loadRecipes();
                    $scope.recipe = {};
                }, function (err) {
                    console.error('Error creating recipe:', err);
                });
        }
    };

    $scope.editRecipe = function (r) {
        $scope.recipe = angular.copy(r);
    };

    $scope.deleteRecipe = function (id) {
        $http.delete(API_URL + id + "/")
            .then(function () {
                $scope.loadRecipes();
            }, function (err) {
                console.error('Error deleting recipe:', err);
            });
    };

    $scope.loadRecipes();
});
