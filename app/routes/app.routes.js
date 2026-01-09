angular.module("app").config(function ($routeProvider) {
    $routeProvider
        .when("/", {
            templateUrl: "app/views/main.view.html",
            controller: "MainCtrl",
        })

        .otherwise({ redirectTo: "/" });
});
