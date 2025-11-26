import React, { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Search, ShoppingCart, Trash2 } from "lucide-react";

type DashboardLayoutProps = {
  isBlurred: boolean;
};

type Product = {
  id: number;
  name: string;
  price: number;
  unit: string;
  category_id: number;
  image_url: string | null;
};

type Category = {
  id: number;
  name: string;
  slug: string;
};

const CATEGORIES: Category[] = [
  { id: 1, name: "Frutas", slug: "frutas" },
  { id: 2, name: "Verduras", slug: "verduras" },
  { id: 3, name: "Tubérculos", slug: "tuberculos" },
  { id: 4, name: "Frutales", slug: "frutales" },
  { id: 5, name: "Hortalizas", slug: "hortalizas" },
  { id: 6, name: "Bulbos", slug: "bulbos" },
  { id: 7, name: "Legumbres", slug: "legumbres" },
  { id: 8, name: "Cítricos", slug: "citricos" },
  { id: 9, name: "Tropicales", slug: "tropicales" },
  { id: 10, name: "Hierbas", slug: "hierbas" },
];

type CartItem = {
  product: Product;
  quantity: number;
};

type TicketItem = {
  name: string;
  quantity: number;
  unit: string;
  price: number;
  subtotal: number;
};

type LastSale = {
  created_at: string;
  payment_method: string;
  total: number;
  items: TicketItem[];
};

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ isBlurred }) => {
  // Productos
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);

  // Filtros
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [search, setSearch] = useState("");

  // Carrito
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string>("efectivo");

  // Estados de venta
  const [savingSale, setSavingSale] = useState(false);
  const [saleError, setSaleError] = useState<string | null>(null);
  const [saleSuccess, setSaleSuccess] = useState<string | null>(null);
  const [lastSale, setLastSale] = useState<LastSale | null>(null);

  // Cargar productos desde Supabase (cloud)
  useEffect(() => {
    const loadProducts = async () => {
      setLoadingProducts(true);
      setErrorProducts(null);

      const { data, error } = await supabase
        .from("products")
        .select("id, name, price, unit, category_id, image_url")
        .order("id", { ascending: true });

      if (error) {
        console.error("Error cargando productos:", error);
        setErrorProducts("No se pudieron cargar los productos.");
        setLoadingProducts(false);
        return;
      }

      setProducts((data || []) as Product[]);
      setLoadingProducts(false);
    };

    loadProducts();
  }, []);

  // Productos filtrados
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        selectedCategoryId === null || p.category_id === selectedCategoryId;
      const matchSearch =
        search.trim() === "" ||
        p.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, selectedCategoryId, search]);

  // Manejo de carrito
  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const total = useMemo(
    () =>
      cart.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0
      ),
    [cart]
  );

  // Confirmar venta DIRECTO contra BD (sin Edge Function)
  const handleConfirmSale = async () => {
    setSaleError(null);
    setSaleSuccess(null);

    if (cart.length === 0) {
      setSaleError("No hay productos en el carrito.");
      return;
    }

    setSavingSale(true);
    try {
      // Usuario autenticado
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        console.error("Error obteniendo usuario:", userError);
        setSaleError("No se pudo obtener el usuario actual.");
        setSavingSale(false);
        return;
      }

      // Insertar cabecera
      const { data: saleHeaderData, error: saleHeaderError } = await supabase
        .from("sales_header")
        .insert({
          user_id: user.id,
          total: total,
          payment_method: paymentMethod,
        })
        .select("id, created_at, payment_method, total")
        .single();

      if (saleHeaderError || !saleHeaderData) {
        console.error("Error insertando sales_header:", saleHeaderError);
        setSaleError("No se pudo registrar la cabecera de la venta.");
        setSavingSale(false);
        return;
      }

      const saleId = saleHeaderData.id as number;

      // Detalle
      const detailsPayload = cart.map((item) => ({
        sale_id: saleId,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price,
        subtotal: item.product.price * item.quantity,
      }));

      const { error: saleDetailError } = await supabase
        .from("sales_detail")
        .insert(detailsPayload);

      if (saleDetailError) {
        console.error("Error insertando sales_detail:", saleDetailError);
        setSaleError("No se pudo registrar el detalle de la venta.");
        setSavingSale(false);
        return;
      }

      // Construimos ticket a partir del carrito actual
      const ticketItems: TicketItem[] = cart.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        unit: item.product.unit,
        price: item.product.price,
        subtotal: item.product.price * item.quantity,
      }));

      setLastSale({
        created_at: saleHeaderData.created_at,
        payment_method: saleHeaderData.payment_method,
        total: saleHeaderData.total,
        items: ticketItems,
      });

      clearCart();
      setSaleSuccess("Venta registrada correctamente.");
    } catch (err) {
      console.error("Error inesperado en handleConfirmSale:", err);
      setSaleError("Ocurrió un error inesperado al registrar la venta.");
    } finally {
      setSavingSale(false);
    }
  };

  const blurClass = isBlurred ? "pointer-events-none blur-sm" : "";

  return (
    <div
      className={`flex h-full w-full p-6 gap-6 transition-filter ${blurClass}`}
    >
      {/* Columna izquierda: productos */}
      <div className="flex flex-col flex-1 bg-white rounded-2xl shadow-md p-4">
        {/* Buscador */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar producto..."
              className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Filtro por categorías */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
          <button
            className={`px-3 py-1 rounded-full text-xs border ${
              selectedCategoryId === null
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-700"
            }`}
            onClick={() => setSelectedCategoryId(null)}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`px-3 py-1 rounded-full text-xs border whitespace-nowrap ${
                selectedCategoryId === cat.id
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-700"
              }`}
              onClick={() => setSelectedCategoryId(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de productos */}
        {loadingProducts ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            Cargando productos...
          </div>
        ) : errorProducts ? (
          <div className="flex-1 flex items-center justify-center text-red-500 text-sm">
            {errorProducts}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            No hay productos que coincidan.
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 overflow-auto">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                className="flex flex-col items-start border rounded-xl p-3 hover:shadow-sm hover:border-green-500 transition text-left"
                onClick={() => addToCart(product)}
              >
                <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 overflow-hidden flex items-center justify-center">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-xs text-gray-400">Sin imagen</span>
                  )}
                </div>
                <div className="text-sm font-semibold line-clamp-2 mb-1">
                  {product.name}
                </div>
                <div className="text-xs text-gray-500">
                  S/ {product.price.toFixed(2)} / {product.unit}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Columna derecha: carrito + resumen */}
      <div className="w-full max-w-md flex flex-col bg-white rounded-2xl shadow-md p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Carrito
          </h2>
          <button
            onClick={clearCart}
            className="flex items-center gap-1 text-xs text-red-500"
          >
            <Trash2 className="h-4 w-4" />
            Vaciar
          </button>
        </div>

        {/* Items del carrito */}
        <div className="flex-1 overflow-auto my-3">
          {cart.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-400 text-sm">
              No hay productos en el carrito.
            </div>
          ) : (
            <ul className="space-y-2">
              {cart.map((item) => (
                <li
                  key={item.product.id}
                  className="flex items-center justify-between gap-2 border-b pb-2"
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      {item.product.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      S/ {item.product.price.toFixed(2)} x {item.quantity}{" "}
                      {item.product.unit}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={1}
                      className="w-14 border rounded px-1 py-0.5 text-sm"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          item.product.id,
                          Number(e.target.value) || 1
                        )
                      }
                    />
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Resumen y confirmar */}
        <div className="border-t pt-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Total</span>
            <span className="font-semibold">S/ {total.toFixed(2)}</span>
          </div>

          <div className="flex flex-col gap-1 text-sm">
            <span className="font-medium">Método de pago</span>
            <select
              className="border rounded-lg px-2 py-1 text-sm"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="efectivo">Efectivo</option>
              <option value="yape">Yape</option>
              <option value="plin">Plin</option>
              <option value="tarjeta">Tarjeta</option>
            </select>
          </div>

          {saleError && (
            <div className="text-xs text-red-600">{saleError}</div>
          )}

          {saleSuccess && (
            <div className="text-xs text-green-600">{saleSuccess}</div>
          )}

          <button
            onClick={handleConfirmSale}
            disabled={savingSale || cart.length === 0}
            className="w-full mt-2 py-2 rounded-lg text-sm font-semibold bg-green-600 text-white disabled:bg-gray-300"
          >
            {savingSale ? "Guardando venta..." : "Confirmar venta"}
          </button>

          {/* Ticket última venta */}
          {lastSale && (
            <div className="mt-4 border-t pt-3 text-xs text-gray-700 space-y-1">
              <div className="font-semibold mb-1">Ticket última venta</div>
              <div className="flex justify-between">
                <span>{new Date(lastSale.created_at).toLocaleString()}</span>
                <span>Total ({lastSale.payment_method})</span>
              </div>
              <ul className="mt-1 space-y-0.5">
                {lastSale.items.map((item, idx) => (
                  <li
                    key={`${item.name}-${idx}`}
                    className="flex justify-between"
                  >
                    <span>
                      {item.quantity} x {item.name}
                    </span>
                    <span>S/ {item.subtotal.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between font-semibold mt-1">
                <span>Total efectivo</span>
                <span>S/ {lastSale.total.toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
