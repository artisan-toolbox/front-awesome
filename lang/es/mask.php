<?php

declare(strict_types=1);

return [
    'errors' => [
        'invalidDefinition' => 'La definición de la máscara no es válida.',
        'valueMismatch' => 'El valor no se ajusta a la máscara.',
        'incompleteValue' => 'Ingresa un valor completo para la máscara.',
    ],
    'brazilian' => [
        'incomplete' => [
            'cpf' => 'Ingresa los once dígitos del CPF.',
            'cnpjLegacy' => 'Ingresa los catorce dígitos del CNPJ.',
            'cnpj' => 'Ingresa doce letras o dígitos seguidos de dos dígitos.',
            'cep' => 'Ingresa los ocho dígitos del código postal.',
            'phone' => 'Ingresa un número de teléfono brasileño completo.',
            'landline' => 'Ingresa un número fijo de ocho dígitos que empiece por un dígito del 2 al 6.',
            'mobile' => 'Ingresa un número móvil de nueve dígitos que empiece por 7, 8 o 9.',
            'regionalLandline' => 'Ingresa el código de área y un número fijo de ocho dígitos.',
            'regionalMobile' => 'Ingresa el código de área y un número móvil de nueve dígitos.',
            'regionalPhone' => 'Ingresa el código de área y un número de teléfono completo.',
            'shortCode3' => 'Ingresa un código corto de tres dígitos que empiece por 1.',
            'shortCode4' => 'Ingresa un código corto de cuatro dígitos que empiece por 1.',
            'shortCode5' => 'Ingresa un código corto de cinco dígitos que empiece por 103 o 106.',
            'serviceCenter' => 'Ingresa un número de ocho dígitos que empiece por 300 o 400.',
            'nonGeographicPhone' => 'Ingresa un número 0300, 0303, 0500, 0800 o 0900 completo.',
            'tollFree' => 'Ingresa un número 0800 completo.',
            'sharedCost' => 'Ingresa un número 0300 completo.',
            'donation' => 'Ingresa un número 0500 completo.',
            'premium' => 'Ingresa un número 0900 completo.',
            'telemarketing' => 'Ingresa un número 0303 completo.',
            'internationalPhone' => 'Ingresa el código de país 55, el código de área y un número de teléfono completo.',
        ],
    ],
    'incomplete' => [
        'ipv4' => 'Ingresa una dirección IPv4 válida.',
        'ipv6' => 'Ingresa una dirección IPv6 válida.',
        'ip' => 'Ingresa una dirección IPv4 o IPv6 válida.',
        'hexColor' => 'Ingresa un color con 3, 4, 6 u 8 dígitos hexadecimales.',
        'uuid' => 'Ingresa los 32 dígitos hexadecimales del UUID.',
        'macAddress' => 'Ingresa los 12 dígitos hexadecimales de la dirección MAC.',
    ],
];
