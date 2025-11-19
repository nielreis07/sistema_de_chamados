<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Http\Services\UserService;

class UserController extends Controller
{
    public function criarUser(Request $request)
    {
        $userService = new UserService();
        $user = $userService->criarUser($request->all());
        return response()->json($user, 201);
    }

    public function buscarUserPorId($id)
    {
        $userService = new UserService();
        $user = $userService->buscarUserPorId($id);
        return response()->json($user, 200);
    }

    public function atualizarUser(Request $request, $id)
    {
        $userService = new UserService();
        $user = $userService->atualizarUser($request->all(), $id);
        return response()->json($user, 200);
    }

    public function buscarTodosUsers()
    {
        $userService = new UserService();
        $users = $userService->buscarTodosUsers();
        return response()->json($users, 200);
    }

    public function deletarUser($id)
    {
        $userService = new UserService();
        $user = $userService->deletarUser($id);
        return response()->json($user, 200);
    }
}