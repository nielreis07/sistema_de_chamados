<?php

namespace App\Http\Services;

use App\Models\User;
use Exception;
use Illuminate\Support\Facades\Hash;

class UserService
{
    public function criarUser(array $data)
    {
        $user = new User();
        $user->name = $data['name'] ?? null;
        $user->email = $data['email'];
        $user->password = Hash::make($data['password']);
        $user->save();
        return $user;
    }

    public function buscarUserPorId($id)
    {
        return User::find($id);
    }

    public function atualizarUser(array $data, $id)
    {
        $user = User::find($id);
        $user->fill($data);
        $user->name = $data['name'] ?? null;
        $user->email = $data['email'];
        if(isset($data['password'])){
            $user->password = Hash::make($data['password']);
        }
        $user->save();
        return $user;
    }

    public function buscarTodosUsers()
    {
        $users = User::all();
        if($users->isEmpty()){
            throw new Exception('Nenhum usuário encontrado', 404);
        }
        return $users;
    }

    public function deletarUser($id)
    {
        $user = User::find($id);
        $user->delete();
        return $user;
    }
}