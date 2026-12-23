import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { useUser } from '../../contexts/UserContext';
import { useCart } from '../../contexts/CartContext';
import { addressService, orderService } from '../../services/api';
import TransitionPopup from '../../components/TransitionPopup/TransitionPopup';

const createEmptyFormData = (user) => ({
    name: user?.first_name || '',
    surname: user?.last_name || '',
    email: user?.email || '',
    addressLine1: '',
    addressLine2: '',
    doorCode: '',
    postalCode: '',
    town: '',
    province: 'Stockholm',
    prefix: '+46',
    phone: String(user?.phone || ''),
    specialNotes: '',
});

const normalizeSwedishMobile = (phone) => {
    const normalized = String(phone ?? '').trim().replace(/[\s-]/g, '');

    if (/^07\d{8}$/.test(normalized)) return `+46${normalized.slice(1)}`;
    if (/^7\d{8}$/.test(normalized)) return `+46${normalized}`;
    if (/^\+467\d{8}$/.test(normalized)) return normalized;

    return null;
};

const getNationalPhoneDisplay = (phone) => {
    const phoneValue = String(phone ?? '');
    const normalizedPhone = normalizeSwedishMobile(phoneValue);
    return normalizedPhone ? `0${normalizedPhone.slice(3)}` : phoneValue;
};

const formatBackendError = (value) => {
    if (Array.isArray(value)) return value.map(formatBackendError).filter(Boolean).join(' ');
    if (value && typeof value === 'object') {
        return Object.values(value).map(formatBackendError).filter(Boolean).join(' ');
    }
    return value ? String(value) : '';
};

const splitWhatsappNumber = (fullNumber) => {
    const cleaned = String(fullNumber || '').trim();
    if (!cleaned) return {};
    const commonPrefixes = ['+358', '+46', '+98', '+44', '+49', '+45', '+47', '+31', '+33', '+34', '+39', '+91', '+1'];
    const matched = commonPrefixes.find((p) => cleaned.startsWith(p));
    if (matched) {
        return { whatsappPrefix: matched, whatsappNumber: cleaned.slice(matched.length) };
    }
    const digits = cleaned.replace(/^\+/, '');
    if (digits.length > 10) {
        return { whatsappPrefix: `+${digits.slice(0, 2)}`, whatsappNumber: digits.slice(2) };
    }
    return { whatsappPrefix: '+', whatsappNumber: digits };
};

const getMissingProductMessage = (errorData, cartItems) => {
    const backendMessage = formatBackendError(errorData);
    const missingProductIds = [
        ...new Set(
            Array.from(
                backendMessage.matchAll(/product with id\s+(\d+)\s+not found/gi),
                (match) => match[1]
            )
        ),
    ];

    if (missingProductIds.length === 0) return null;

    const missingProductNames = [
        ...new Set(
            missingProductIds
                .map((id) => {
                    const item = cartItems.find(
                        (cartItem) => String(cartItem.id) === id
                    );
                    return item?.name || item?.title;
                })
                .filter(Boolean)
        ),
    ];

    if (missingProductNames.length === 0) {
        return "A dish in your cart is no longer available. Please remove it from your cart and try again.";
    }

    const removalInstruction = missingProductNames.length === 1
        ? "Please remove it from your cart and try again."
        : "Please remove them from your cart and try again.";

    return `${missingProductNames.map((name) => `${name} is no longer available.`).join(' ')} ${removalInstruction}`;
};

const AddressPage = () => {
    const navigate = useNavigate();
    const { user, isGuest } = useUser();
    const { cart, scheduledDelivery, setCreatedOrderId } = useCart();

    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        email: '',
        addressLine1: '',
        addressLine2: '',
        doorCode: '',
        postalCode: '',
        town: '',
        province: 'Stockholm',
        prefix: '+46',
        phone: '',
        whatsappPrefix: '+46',
        whatsappNumber: '',
        sameAsMobile: false,
        specialNotes: '',
    });
    const ADDRESS_FORM_STORAGE_KEY = user
        ? `checkoutAddressForm_user_${user.id}`
        : 'checkoutAddressForm_guest';

    const GUEST_CONTACT_STORAGE_KEY = "guestCheckoutContact";
    const [hasRestoredForm, setHasRestoredForm] = useState(false);
    const [hasSavedFormForCurrentUser, setHasSavedFormForCurrentUser] = useState(false);

    const [errors, setErrors] = useState({});
    const [loadingAddress, setLoadingAddress] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saveAddressDefault, setSaveAddressDefault] = useState(false);
    const submissionLockRef = useRef(false);
    const [initialAddress, setInitialAddress] = useState(null);
    const [showPayPopup, setShowPayPopup] = useState(false);
    const [deliverySlotUnavailable, setDeliverySlotUnavailable] = useState(false);

    const nameRef = useRef(null);
    const surnameRef = useRef(null);
    const emailRef = useRef(null);
    const addressLine1Ref = useRef(null);
    const postalCodeRef = useRef(null);
    const townRef = useRef(null);
    const phoneRef = useRef(null);

    useEffect(() => {
    setHasRestoredForm(false);

const savedFormData = localStorage.getItem(ADDRESS_FORM_STORAGE_KEY);

const savedGuestContact = !user
    ? localStorage.getItem(GUEST_CONTACT_STORAGE_KEY)
    : null;

const guestContact = savedGuestContact
    ? JSON.parse(savedGuestContact)
    : null;

setHasSavedFormForCurrentUser(Boolean(savedFormData));

    if (savedFormData) {
        try {
            const saved = JSON.parse(savedFormData);
            if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
                throw new Error('Saved checkout details are not an object');
            }
            setFormData({
                ...createEmptyFormData(user),
                ...saved,
                email: typeof saved.email === 'string' ? saved.email : '',
                phone: getNationalPhoneDisplay(typeof saved.phone === 'string' ? saved.phone : ''),
                province: 'Stockholm',
                prefix: '+46',
            });
        } catch (error) {
            console.error("Failed to restore checkout address:", error);
            localStorage.removeItem(ADDRESS_FORM_STORAGE_KEY);
            setFormData(createEmptyFormData(user));
            setHasSavedFormForCurrentUser(false);
        }
    } else {
sessionStorage.removeItem('checkoutAddressForm_guest');

setFormData({
    name: user?.first_name || guestContact?.name || '',
    surname: user?.last_name || guestContact?.surname || '',
    email: user?.email || guestContact?.email || '',
    addressLine1: '',
    addressLine2: '',
    doorCode: '',
    postalCode: '',
    town: '',
    province: 'Stockholm',
    prefix: user?.phone_prefix || guestContact?.prefix || '',
    phone: user?.phone || guestContact?.phone || '',
    specialNotes: ''
});
    }

    setHasRestoredForm(true);
}, [ADDRESS_FORM_STORAGE_KEY, user]);

    useEffect(() => {
        if (!hasRestoredForm) return;

        localStorage.setItem(
            ADDRESS_FORM_STORAGE_KEY,
            JSON.stringify(formData)
        );
    }, [formData, hasRestoredForm, ADDRESS_FORM_STORAGE_KEY]);

    useEffect(() => {
        if (!hasRestoredForm || user) return;

        const guestContact = {
            name: formData.name,
            surname: formData.surname,
            email: formData.email,
            prefix: formData.prefix,
            phone: formData.phone,
        };

        localStorage.setItem(
            GUEST_CONTACT_STORAGE_KEY,
            JSON.stringify(guestContact)
        );
    }, [formData, hasRestoredForm, user]);

    useEffect(() => {
        if (!hasRestoredForm) return;

        if (!cart || cart.length === 0 || !scheduledDelivery) {
            navigate('/your-cart');
            return;
        }

        if (!user && !isGuest) {
            navigate('/login');
            return;
        }

        if (user) {
            if (!hasSavedFormForCurrentUser) {
                setFormData(prev => {
                    return {
                        ...prev,
                        name: user.first_name || "",
                        surname: user.last_name || "",
                        email: user.email || "",
                        phone: getNationalPhoneDisplay(user.phone || ""),
                        prefix: "+46",
                        ...splitWhatsappNumber(user.whatsapp_number)
                    };
                });
            } else if (user.whatsapp_number) {
                setFormData(prev => (
                    prev.whatsappNumber
                        ? prev
                        : {
                            ...prev,
                            ...splitWhatsappNumber(user.whatsapp_number)
                        }
                ));
            }

            const fetchSavedAddress = async () => {
                setLoadingAddress(true);
                try {
                    const response = await addressService.getSavedAddress();
                    const savedAddress = response?.address;

if (
    savedAddress &&
    Object.keys(savedAddress).length > 0 &&
    !hasSavedFormForCurrentUser
) {                      setInitialAddress(savedAddress);
                        setFormData(prev => ({
                            ...prev,
                            addressLine1: savedAddress.street_address || "",
                            addressLine2: savedAddress.house_name || "",
                            doorCode: savedAddress.door_code || "",
                            postalCode: String(savedAddress.postal_code || ""),
                            town: String(savedAddress.town || ""),
                            province: savedAddress.province
                                ? savedAddress.province.charAt(0).toUpperCase() + savedAddress.province.slice(1)
                                : "Stockholm",
                            ...splitWhatsappNumber(savedAddress.whatsapp_number),
                            specialNotes: savedAddress.additional_notes || ""
                        }));
                    }
                } catch (err) {
                    console.error("Error fetching saved address:", err);
                } finally {
                    setLoadingAddress(false);
                }
            };
            fetchSavedAddress();
        }
    }, [user, isGuest, cart, scheduledDelivery, navigate, hasRestoredForm, hasSavedFormForCurrentUser]);

    const handleChange = (e) => {
        const value = e.target.name === 'email'
            ? e.target.value.toLowerCase()
            : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setDeliverySlotUnavailable(false);

        // Prevent multiple submissions before React updates the UI
        if (submissionLockRef.current) return;

        submissionLockRef.current = true;

        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        } else if (formData.name.trim().length > 150) {
            newErrors.name = "Name must be 150 characters or fewer.";
        }
        if (!formData.surname.trim()) {
            newErrors.surname = "Surname is required";
        } else if (formData.surname.trim().length > 150) {
            newErrors.surname = "Surname must be 150 characters or fewer.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            newErrors.email = "Email format is invalid";
        }

        if (formData.addressLine1.trim().length > 255) {
            newErrors.addressLine1 = "Address must be 255 characters or fewer.";
        }
        if ((formData.addressLine2 || '').trim().length > 255){
            newErrors.addressLine2 = "Apartment or floor must be 255 characters or fewer.";
        }
        if ((formData.doorCode || '').trim().length > 20) {
            newErrors.doorCode = "Door code must be 20 characters or fewer.";
        }
        if ((formData.town || '').trim().length > 100) {
            newErrors.town = "Town must be 100 characters or fewer.";
        } else if (formData.town.trim() && !/\p{L}/u.test(formData.town.trim())) {
            newErrors.town = "Please enter a valid town.";
        }
        if ((formData.specialNotes || '').length > 500) {
            newErrors.specialNotes = "Maximum 500 characters.";
        }

        const addressIsEmpty = 
            !formData.addressLine1.trim() && 
            !formData.postalCode.trim() && 
            !formData.town.trim();

        const hasValidSavedAddress = initialAddress &&
            initialAddress.street_address &&
            initialAddress.street_address.trim() &&
            initialAddress.postal_code &&
            initialAddress.postal_code.trim() &&
            initialAddress.town &&
            initialAddress.town.trim();

        const shouldValidateAddress = isGuest || !hasValidSavedAddress || !addressIsEmpty;

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone is required";
        } else if (!normalizeSwedishMobile(formData.phone)) {
            newErrors.phone = "Please enter a valid Swedish mobile number.";
        }

        const combinedWhatsapp = (formData.whatsappNumber || '').trim()
            ? `${(formData.whatsappPrefix || '+46').trim()}${(formData.whatsappNumber || '').trim().replace(/^0+/, '')}`.replace(/[\s()-]/g, '')
            : '';
        if (combinedWhatsapp && !/^\+[1-9]\d{7,14}$/.test(combinedWhatsapp)) {
            newErrors.whatsappNumber = "Enter a valid WhatsApp number (e.g. +46 701234567, 8–15 digits).";
        }

        const normalizedPostalCode = formData.postalCode.trim().replace(/\s/g, '');
        if (!formData.postalCode.trim()) {
            newErrors.postalCode = "Postal code is required";
        } else if (!/^\d{3}\s?\d{2}$/.test(formData.postalCode.trim())) {
            newErrors.postalCode = "Please enter a valid Swedish postal code.";
        } else if (
            !normalizedPostalCode.startsWith('1') &&
            !(Number(normalizedPostalCode) >= 76000 && Number(normalizedPostalCode) <= 76499)
        ) {
            newErrors.postalCode = "Sorry, we only deliver within Stockholm County.";
        }

        // Required address fields
        if (shouldValidateAddress) {
            if (!formData.addressLine1.trim() && !newErrors.addressLine1) {
                newErrors.addressLine1 = "Address is required";
            }
            if (!formData.town.trim() && !newErrors.town) {
                newErrors.town = "Town is required";
            }
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);

            if (newErrors.name && nameRef.current) {
                nameRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                nameRef.current.focus();
            } else if (newErrors.surname && surnameRef.current) {
                surnameRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                surnameRef.current.focus();
            } else if (newErrors.email && emailRef.current) {
                emailRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                emailRef.current.focus();
            } else if (newErrors.addressLine1 && addressLine1Ref.current) {
                addressLine1Ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                addressLine1Ref.current.focus();
            } else if (newErrors.postalCode && postalCodeRef.current) {
                postalCodeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                postalCodeRef.current.focus();
            } else if (newErrors.town && townRef.current) {
                townRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                townRef.current.focus();
            } else if (newErrors.phone && phoneRef.current) {
                phoneRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                phoneRef.current.focus();
            }
            submissionLockRef.current = false;

            return;
        }

        setIsSubmitting(true);
        setErrors({});

        let orderCreated = false;

        try {

            const addressObj = {
                ...((formData.addressLine2 || '').trim() ? { house_name: (formData.addressLine2 || '').trim() } : {}),
                ...((formData.doorCode || '').trim() ? { door_code: (formData.doorCode || '').trim() } : {}),
                street_address: formData.addressLine1.trim(),
                town: formData.town.trim(),
                province: "Stockholm",
                postal_code: normalizedPostalCode,
                whatsapp_number: (formData.whatsappNumber || '').trim()
                    ? `${(formData.whatsappPrefix || '+46').trim()}${(formData.whatsappNumber || '').trim().replace(/^0+/, '')}`.replace(/[\s()-]/g, '')
                    : '',
                additional_notes: (formData.specialNotes || '').trim()
            };

            if (user && saveAddressDefault && !addressIsEmpty) {
                await addressService.updateSavedAddress(addressObj);
            }

            const orderPayload = {
                items: cart.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity,
                    options: item.options || [],
                    custom_inputs: item.custom_inputs || {},
                    selected_custom_inputs: item.selected_custom_inputs || []
                })),
                delivery: {
                    date: scheduledDelivery.date.split('T')[0],
                    slot_id: scheduledDelivery.slotId
                }
            };

            if (!user) {
                orderPayload.customer = {
                    first_name: formData.name.trim(),
                    last_name: formData.surname.trim(),
                    email: formData.email.trim().toLowerCase(),
                    phone: normalizeSwedishMobile(formData.phone),
                    whatsapp_number: combinedWhatsapp
                };
                orderPayload.address = addressObj;
            } else {
                let isAddressModified = false;
                if (!initialAddress) {
                    isAddressModified = !addressIsEmpty;
                } else {
                    isAddressModified =
                        (addressObj.street_address !== (initialAddress.street_address || "")) ||
                        ((addressObj.house_name || "") !== (initialAddress.house_name || "")) ||
                        ((addressObj.door_code || "") !== (initialAddress.door_code || "")) ||
                        (addressObj.town !== (initialAddress.town || "")) ||
                        (addressObj.province.toLowerCase() !== (initialAddress.province || "Stockholm").toLowerCase()) ||
                        (addressObj.postal_code !== (initialAddress.postal_code || "").replace(/\s/g, "")) ||
                        (addressObj.additional_notes !== (initialAddress.additional_notes || ""));
                }

                if (isAddressModified) {
                    orderPayload.address = addressObj;
                }
            }

            const response = await orderService.createOrder(orderPayload);

            // Mark the order as created to prevent duplicate submissions
            orderCreated = true;
            
            const orderId = response.id;
            localStorage.setItem('createdOrderId', orderId);
            localStorage.setItem('createdOrderDetails', JSON.stringify(response));
            if (response.checkout_token) {
                localStorage.setItem('createdOrderCheckoutToken', response.checkout_token);
            }
            if (setCreatedOrderId) {
                setCreatedOrderId(orderId);
            }

            setShowPayPopup(true);
            setTimeout(() => {
                navigate('/pay');
                window.scrollTo(0, 0);
            }, 1500);
        } catch (err) {
            console.error("Order creation failed:", err);
            if (err.response?.data) {
                console.error("Order creation validation errors:", err.response.data);
                const data = err.response.data;
                const fieldErrors = {};

                const backendErrorText = JSON.stringify(data).toLowerCase();
                const isSlotCapacityError =
                    /(slot|delivery time)/.test(backendErrorText) &&
                    /(full|capacity|unavailable|no longer|maximum|limit|no available|booked)/.test(backendErrorText);
                const missingProductMessage = getMissingProductMessage(data, cart);

                if (missingProductMessage) {
                    fieldErrors.submit = missingProductMessage;
                } else if (isSlotCapacityError) {
                    setDeliverySlotUnavailable(true);
                    fieldErrors.submit = "That delivery time has just filled up. Please choose another available time.";
                } else {
                    const fieldMap = {
                        first_name: 'name',
                        name: 'name',
                        last_name: 'surname',
                        surname: 'surname',
                        email: 'email',
                        phone: 'phone',
                        prefix: 'phone',
                        street_address: 'addressLine1',
                        address_line_1: 'addressLine1',
                        house_name: 'addressLine2',
                        address_line_2: 'addressLine2',
                        door_code: 'doorCode',
                        postal_code: 'postalCode',
                        town: 'town',
                        province: 'province',
                        additional_notes: 'specialNotes',
                    };
                    const addFieldErrors = (source) => {
                        if (!source || typeof source !== 'object' || Array.isArray(source)) {
                            return false;
                        }

                        let mappedAny = false;
                        Object.entries(source).forEach(([backendField, value]) => {
                            const field = fieldMap[backendField];
                            const message = formatBackendError(value);
                            if (field && message) {
                                fieldErrors[field] = message;
                                mappedAny = true;
                            } else if (message) {
                                fieldErrors.submit = fieldErrors.submit || message;
                            }
                        });
                        return mappedAny;
                    };

                    const addNamespaceErrors = (source) => {
                        if (source && typeof source === 'object' && !Array.isArray(source)) {
                            addFieldErrors(source);
                        } else if (source) {
                            fieldErrors.submit = fieldErrors.submit || formatBackendError(source);
                        }
                    };

                    addNamespaceErrors(data.customer);
                    addNamespaceErrors(data.address);
                    addFieldErrors(data.fields);

                    Object.entries(data).forEach(([backendField, value]) => {
                        const field = fieldMap[backendField];
                        const message = formatBackendError(value);
                        if (field && message) fieldErrors[field] = message;
                    });

                    if (data.error) {
                        if (!addFieldErrors(data.error)) {
                            fieldErrors.submit = formatBackendError(data.error);
                        }
                    }
                    if (data.delivery || data.items || data.non_field_errors) {
                        fieldErrors.submit = [
                            fieldErrors.submit,
                            formatBackendError(data.delivery),
                            formatBackendError(data.items),
                            formatBackendError(data.non_field_errors),
                        ].filter(Boolean).join(' ');
                    }
                    if (!Object.keys(fieldErrors).length) {
                        fieldErrors.submit = formatBackendError(data.detail || data.message || data);
                    }
                }

                if (Object.keys(fieldErrors).length === 0) {
                    fieldErrors.submit = data.error || data.detail || data.message || "Failed to create order. Please check details and try again.";
                }
                setErrors(fieldErrors);
            } else {
                setErrors({ submit: "Failed to create order. Please check details and try again." });
            }
        } finally {
            if (!orderCreated) {
                submissionLockRef.current = false;
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="flex justify-center px-1 md:px-8 lg:px-12 w-full py-2 md:py-4 lg:py-6 xl:py-8">
            <TransitionPopup
                isOpen={showPayPopup}
                title="Address Confirmed!"
                message="Proceeding to payment options..."
            />

            <form noValidate onSubmit={handleSubmit} className="p-8 md:p-12 lg:p-16 rounded-[20px] max-w-[1440px] w-full space-y-6 md:space-y-8 font-inter">

                {/* Title */}
                <h1 className="font-inter font-bold text-[24px] md:text-[32px] xl:text-[40px] leading-[130%] mb-8 md:mb-12">
                    Address
                </h1>
                {loadingAddress && <p className="text-[#E6B220] font-inter text-xs md:text-sm animate-pulse mb-4">Loading saved address...</p>}

                {/* Name & Surname Section */}
                <div className="space-y-6 md:space-y-8">
                    <div className="w-full md:max-w-[451px] lg:max-w-[745px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Name :
                        </label>
                        <input ref={nameRef} type="text" name="name" autoComplete="given-name" maxLength={150} value={formData.name} onChange={handleChange} required className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.name ? 'border border-[#CC0000]' : ''}`} />
                        {errors.name && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.name}</p>}
                    </div>
                    <div className="w-full md:max-w-[451px] lg:max-w-[745px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Surname :
                        </label>
                        <input ref={surnameRef} type="text" name="surname" autoComplete="family-name" maxLength={150} value={formData.surname} onChange={handleChange} required className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.surname ? 'border border-[#CC0000]' : ''}`} />
                        {errors.surname && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.surname}</p>}
                    </div>
                    <div className="w-full md:max-w-[451px] lg:max-w-[745px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Email :
                        </label>
                        <input ref={emailRef} type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.email ? 'border border-[#CC0000]' : ''}`} />
                        {errors.email && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.email}</p>}
                    </div>
                </div>

                {/* Address Section */}
                <div className="space-y-4 w-full pt-2">
                    <div className="w-full md:max-w-[626px] lg:max-w-[1000px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Address:
                        </label>
                        <input ref={addressLine1Ref} name="addressLine1" autoComplete="street-address" maxLength={255} value={formData.addressLine1} onChange={handleChange} className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none mb-2 ${errors.addressLine1 ? 'border border-[#CC0000]' : ''}`} required />
                        {errors.addressLine1 && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2 mb-4">{errors.addressLine1}</p>}

                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[18px] leading-[130%] mb-2">
                            Apartment, floor (optional)
                        </label>
                        <input name="addressLine2" autoComplete="address-line2" maxLength={255} value={formData.addressLine2} onChange={handleChange} className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.addressLine2 ? 'border border-[#CC0000]' : ''}`} />
                        {errors.addressLine2 && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.addressLine2}</p>}

                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[18px] leading-[130%] mb-2 mt-4">
                            Door code (optional)
                        </label>
                        <input name="doorCode" maxLength={20} value={formData.doorCode} onChange={handleChange} className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.doorCode ? 'border border-[#CC0000]' : ''}`} />
                        {errors.doorCode && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.doorCode}</p>}
                    </div>
                </div>

                {/* Postal & Town */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-28 lg:gap-36 w-full max-w-[1000px] pt-2">
                    <div className="w-full md:max-w-[257px] lg:max-w-[424px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Postal code:
                        </label>
                        <input ref={postalCodeRef} type="text" name="postalCode" autoComplete="postal-code" inputMode="numeric" maxLength={6} value={formData.postalCode} onChange={handleChange} required className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.postalCode ? 'border border-[#CC0000]' : ''}`} />
                        {errors.postalCode && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.postalCode}</p>}
                    </div>
                    <div className="w-full md:max-w-[257px] lg:max-w-[424px]">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Town:
                        </label>
                        <input ref={townRef} type="text" name="town" autoComplete="address-level2" maxLength={100} value={formData.town} onChange={handleChange} required className={`w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.town ? 'border border-[#CC0000]' : ''}`} />
                        {errors.town && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.town}</p>}
                    </div>
                </div>

                {/* Province */}
                <div className="w-full md:max-w-[451px] lg:max-w-[745px] pt-2">
                    <div className="w-full">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Province
                        </label>
                        <input name="province" value="Stockholm" readOnly className="w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] text-[#808080] cursor-not-allowed" />
                    </div>
                </div>

                {/* Prefix & Phone */}
                <div className="w-full md:max-w-[451px] lg:max-w-[745px] flex gap-3 md:gap-6 pt-2">
                    <div className="w-[80px] md:w-[100px] lg:w-[120px] shrink-0">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2 whitespace-nowrap">
                            <span className="text-[#CC0000]">*</span> Prefix
                        </label>
                        <input name="prefix" value="+46" readOnly autoComplete="off" className="w-full h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none text-center text-[#808080] cursor-not-allowed" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                            <span className="text-[#CC0000]">*</span> Phone
                        </label>
                        <input ref={phoneRef} type="tel" name="phone" autoComplete="tel" inputMode="numeric" value={formData.phone} onChange={handleChange} required className={`w-full min-w-0 h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.phone ? 'border border-[#CC0000]' : ''}`} />
                        {errors.phone && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.phone}</p>}
                    </div>
                </div>

                {/* WhatsApp Number */}
                <div className="w-full md:max-w-[451px] lg:max-w-[745px] pt-2 mb-4 md:mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%]">
                                WhatsApp number
                            </label>
                            <label className="flex items-center gap-2 font-inter text-[10px] md:text-[14px] xl:text-[18px] cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={Boolean(formData.sameAsMobile)}
                                    onChange={(e) => {
                                        const checked = e.target.checked;
                                        setFormData((prev) => ({
                                            ...prev,
                                            sameAsMobile: checked,
                                            whatsappPrefix: checked ? '+46' : prev.whatsappPrefix,
                                            whatsappNumber: checked ? (prev.phone || '').replace(/\s/g, '').replace(/^0/, '') : prev.whatsappNumber,
                                        }));
                                    }}
                                />
                                Same as mobile
                            </label>
                        </div>
                        <div className="flex gap-3 w-full">
                            <input
                                name="whatsappPrefix"
                                value={formData.whatsappPrefix || '+46'}
                                onChange={handleChange}
                                placeholder="+46"
                                className="w-20 md:w-28 shrink-0 h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none"
                            />
                            <input
                                type="tel"
                                name="whatsappNumber"
                                value={formData.whatsappNumber || ''}
                                onChange={handleChange}
                                placeholder="701234567"
                                className={`flex-1 min-w-0 h-[20px] md:h-[41px] lg:h-[69px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none ${errors.whatsappNumber ? 'border border-[#CC0000]' : ''}`}
                            />
                        </div>
                        {errors.whatsappNumber && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.whatsappNumber}</p>}
                    </div>

                {/* Stockholm Availability Notice */}
                <div className="w-full md:max-w-[451px] lg:max-w-[745px] flex items-center gap-2 font-inter font-semibold text-[10px] md:text-[14px] xl:text-[20px] leading-[130%] pt-1">
                    <FaMapMarkerAlt className="text-[#E6B220] shrink-0" />
                    <span>We currently deliver only within Stockholm County (Stockholms län).</span>
                </div>

                {/* Special Notes */}
                <div className="w-full md:max-w-[451px] lg:max-w-[745px] pt-4">
                    <label className="block font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px] leading-[130%] mb-2">
                        Special notes
                    </label>
                    <textarea
    name="specialNotes"
    value={formData.specialNotes}
    onChange={handleChange}
    maxLength={500}
    className="w-full h-[60px] md:h-[113px] lg:h-[187px] bg-[#D9D9D9] p-4 md:p-5 rounded-[6px] md:rounded-[12px] lg:rounded-[20px] outline-none resize-none"
/>

<p className="text-right text-xs text-gray-600 mt-1">
    {formData.specialNotes.length}/500 characters
</p>
{errors.specialNotes && <p className="text-[#CC0000] font-inter text-[10px] md:text-[12px] xl:text-[14px] mt-2">{errors.specialNotes}</p>}
                </div>

                {/* Save Address Default Checkbox (Only for Logged-In Users) */}
                {user && (
                    <div className="flex items-center gap-4 pt-4">
                        <div
                            className={`w-8 h-8 md:w-10 md:h-10 rounded-[10px] cursor-pointer transition-colors flex items-center justify-center ${saveAddressDefault ? 'bg-[#E6B220]' : 'bg-[#D9D9D9]'}`}
                            onClick={() => setSaveAddressDefault(!saveAddressDefault)}
                        >
                            {saveAddressDefault && (
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                </svg>
                            )}
                        </div>
                        <span className="font-inter font-normal text-[10px] md:text-[14px] xl:text-[24px]">
                            Save this address for future orders
                        </span>
                    </div>
                )}

                {/* Submit */}
                <div className="flex flex-col items-end pt-8 gap-4">
                    {errors.submit && <p className="text-[#CC0000] font-inter text-[12px] md:text-[14px] xl:text-[18px]">{errors.submit}</p>}
                    {deliverySlotUnavailable && (
                        <button
                            type="button"
                            onClick={() => {
                                navigate('/your-cart');
                                window.scrollTo(0, 0);
                            }}
                            className="font-inter text-[#0C8CE9] underline text-[12px] md:text-[14px] xl:text-[18px]"
                        >
                            Choose another delivery time
                        </button>
                    )}
                    <button
                        type="submit"
                        disabled={isSubmitting || loadingAddress}
                        className={`bg-[#E6B220] text-[#F2EDE0] font-inter px-12 py-3 md:py-4 rounded-[8px] font-semibold text-[10px] md:text-[14px] xl:text-[20px] leading-[130%] hover:opacity-90 transition ${isSubmitting || loadingAddress ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {isSubmitting ? "Creating Order..." : "Continue"}
                    </button>
                </div>

            </form>
        </div>
    );
};

export default AddressPage;