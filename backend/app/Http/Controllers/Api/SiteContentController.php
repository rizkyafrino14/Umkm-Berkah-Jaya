<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class SiteContentController extends Controller
{
    private const SETTING_KEY = 'site_content';

    public function show(): JsonResponse
    {
        $setting = SiteSetting::query()->where('key', self::SETTING_KEY)->first();

        return response()->json(['data' => $setting?->value]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate($this->rules());

        $setting = SiteSetting::query()->updateOrCreate(
            ['key' => self::SETTING_KEY],
            ['value' => $validated],
        );

        return response()->json(['data' => $setting->value]);
    }

    public function uploadLogo(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'logo' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);

        $hostingerPublicDirectory = dirname(base_path()).DIRECTORY_SEPARATOR.'public_html';
        $publicRoot = is_dir($hostingerPublicDirectory) ? $hostingerPublicDirectory : public_path();
        $directory = $publicRoot.DIRECTORY_SEPARATOR.'uploads'.DIRECTORY_SEPARATOR.'site';
        File::ensureDirectoryExists($directory, 0755, true);

        $file = $validated['logo'];
        $filename = Str::uuid().'.'.$file->extension();
        $file->move($directory, $filename);

        $url = rtrim((string) config('app.url'), '/').'/uploads/site/'.$filename;

        return response()->json(['data' => ['logo_url' => $url]], Response::HTTP_CREATED);
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'kind' => ['required', 'in:logo,product,hero,gallery,recipe'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $rules = match ($validated['kind']) {
            'logo' => ['dimensions:min_width=640,min_height=640,ratio=1/1'],
            'product' => ['dimensions:min_width=1000,min_height=1000,ratio=1/1'],
            'hero' => ['dimensions:min_width=1000,min_height=1000,ratio=1/1'],
            'gallery' => ['dimensions:min_width=1000,min_height=1250,ratio=4/5'],
            'recipe' => ['dimensions:min_width=1200,min_height=900,ratio=4/3'],
        };
        $request->validate(['image' => $rules]);

        $hostingerPublicDirectory = dirname(base_path()).DIRECTORY_SEPARATOR.'public_html';
        $publicRoot = is_dir($hostingerPublicDirectory) ? $hostingerPublicDirectory : public_path();
        $uploadGroup = $validated['kind'] === 'product' ? 'products' : 'site';
        $directory = $publicRoot.DIRECTORY_SEPARATOR.'uploads'.DIRECTORY_SEPARATOR.$uploadGroup;
        File::ensureDirectoryExists($directory, 0755, true);

        $file = $validated['image'];
        $filename = Str::uuid().'.'.$file->extension();
        $file->move($directory, $filename);
        $url = rtrim((string) config('app.url'), '/').'/uploads/'.$uploadGroup.'/'.$filename;

        return response()->json(['data' => ['image_url' => $url]], Response::HTTP_CREATED);
    }

    private function rules(): array
    {
        return [
            'usaha' => ['required', 'array'],
            'usaha.nama' => ['required', 'string', 'max:120'],
            'usaha.kota' => ['nullable', 'string', 'max:120'],
            'usaha.whatsapp' => ['required', 'string', 'regex:/^\\d{10,20}$/'],
            'usaha.alamat' => ['nullable', 'string', 'max:240'],
            'usaha.peta' => ['nullable', 'url', 'max:500'],
            'usaha.jam' => ['nullable', 'string', 'max:120'],
            'usaha.logo' => ['nullable', 'string', 'max:2048'],
            'usaha.fotoHero' => ['nullable', 'string', 'max:2048'],
            'usaha.url' => ['nullable', 'url', 'max:500'],
            'usaha.verifikasiGoogle' => ['nullable', 'string', 'max:200'],
            'usaha.contoh' => ['required', 'boolean'],
            'konten' => ['required', 'array'],
            'konten.*' => ['required', 'string', 'max:1000'],
            'cerita' => ['required', 'array', 'min:5', 'max:5'],
            'cerita.*' => ['required', 'array', 'size:2'],
            'cerita.*.0' => ['required', 'string', 'max:140'],
            'cerita.*.1' => ['required', 'string', 'max:600'],
            'pameran' => ['required', 'array', 'min:1', 'max:12'],
            'pameran.*.foto' => ['required', 'string', 'max:500'],
            'pameran.*.judul' => ['required', 'string', 'max:120'],
            'pameran.*.teks' => ['required', 'string', 'max:500'],
            'caraPesan' => ['required', 'array', 'min:1', 'max:8'],
            'caraPesan.*' => ['required', 'array', 'size:2'],
            'caraPesan.*.0' => ['required', 'string', 'max:120'],
            'caraPesan.*.1' => ['required', 'string', 'max:500'],
            'kisah' => ['required', 'array', 'min:1', 'max:12'],
            'kisah.*' => ['required', 'array', 'size:2'],
            'kisah.*.0' => ['required', 'string', 'max:120'],
            'kisah.*.1' => ['required', 'string', 'max:1000'],
            'resep' => ['required', 'array', 'min:1', 'max:12'],
            'resep.*.nama' => ['required', 'string', 'max:120'],
            'resep.*.foto' => ['required', 'string', 'max:500'],
            'resep.*.porsi' => ['required', 'string', 'max:80'],
            'resep.*.waktu' => ['required', 'string', 'max:80'],
            'resep.*.kulit' => ['required', 'string', 'max:120'],
            'resep.*.bahan' => ['required', 'array', 'min:1', 'max:30'],
            'resep.*.bahan.*' => ['required', 'string', 'max:200'],
            'resep.*.langkah' => ['required', 'array', 'min:1', 'max:20'],
            'resep.*.langkah.*' => ['required', 'array', 'size:2'],
            'resep.*.langkah.*.0' => ['required', 'string', 'max:120'],
            'resep.*.langkah.*.1' => ['required', 'string', 'max:600'],
            'simpan' => ['required', 'array', 'min:1', 'max:12'],
            'simpan.*' => ['required', 'array', 'size:3'],
            'simpan.*.0' => ['required', 'string', 'max:120'],
            'simpan.*.1' => ['required', 'string', 'max:120'],
            'simpan.*.2' => ['required', 'string', 'max:600'],
            'tanyaJawab' => ['required', 'array', 'min:1', 'max:30'],
            'tanyaJawab.*' => ['required', 'array', 'size:2'],
            'tanyaJawab.*.0' => ['required', 'string', 'max:240'],
            'tanyaJawab.*.1' => ['required', 'string', 'max:1000'],
        ];
    }
}
