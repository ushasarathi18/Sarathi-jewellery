import React, { useState, useEffect, useRef, useMemo } from "react";
const NavigationBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  const allProducts = [
    { id: 1, name: "Daily Wear Ring 1", price: "₹1,59,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRSg0b0QYNuhrMQBUu22g5-mXBXI8JgK_w97Hd_zB99L9islnePlcrA19VMasl5Ba3ufql9aqJo_K2ek1YwUhbvIWf0iJrYLPmDsIoMeFTcERPOao8c_DFNze9lhqpPZRmco8dHqNg&usqp=CAc" },
    { id: 2, name: "Daily Wear Ring 2", price: "₹1,83,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSapN7EP1fUQV82nU7J5yOSSZf4lm3cAmYTAr6VH3qexrv5bBGC3txJNP4G0fbCXCzwozzEFKNdoiGw8z6MfsDmOsqv2_m3n-1X8_wi-yvjLifP8jIEr6ev4BbS_JkNB1iQG_-zmA&usqp=CAc" },
    { id: 3, name: "Daily Wear Ring 3", price: "₹1,90,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRlLT7HCuzcTf8SWfwYwmNfC8TijCYMFH8vsTNPK8ZxJM_T1zrThYkls8FDjTNAodsvwQGWnlCrCa7Q_S2L3DJEe7PmAVPFr5LfmQbs-6jFD38PapZDMPZJHNDuACNFALkBD8YC7g&usqp=CAc" },
    { id: 4, name: "Office Wear Ring 1", price: "₹1,25,000", image: "https://ornatejewels.com/cdn/shop/files/ML05744B_3_16481627-a36f-42bc-b21b-1c384f4660c4.jpg?v=1744010686&width=1080" },
    { id: 5, name: "Office Wear Ring 2", price: "₹1,46,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR08ve9KBFlKDuto0sjfSmL_Aw30H_1vjwC1ZolBvCHPYtoSSRcIBeF1HHvtZga-i6itWYQhDAp3sUBK_5eR38ErIkEfmCqRl6KLm5aLv6oy2GVPsHxaeXs5_bfinsRzkZW7GHmeq4&usqp=CAc" },
    { id: 6, name: "Office Wear Ring 3", price: "₹1,70,000", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhVsvshCkcKHnLiZYW-zZvcb8OMlkfCKl1pQ&s" },

    { id: 7, name: "Hoop Earring 1", price: "₹89,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTauevNWBYQOQwPf_H7XH5w84Zwhm4O32WeqW--hR7k5MQG-iL1b2IU6jAb4xOLsrjtbcPAW13YENmR_dlcq4uMjOYG6DtqYc7M0ZEl6xSWjfjvoVieHSE8hB4p" },
    { id: 8, name: "Hoop Earring 2", price: "₹92,500", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTAY1yiyI-f0SiGOEamdJaGUcJ5XbdVSiPVsoBl4dXkh23gs0GpcKwIB0APEtOn157YWVxBOcwQF0VPEojGk4pYyEtPiURQ3G8Cnb2ly6RqOV_dzoUr9jiFtYc" },
    { id: 9, name: "Hoop Earring 3", price: "₹92,500", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTdYJS4TH5UfHus7INRqUcb7NLdoDDBS90-H6LelKE_WNCB-zWdMqAw3MhISoj2edW6CJfWeS1PMdT1xwvySZM5ldBlGcVgG84RsJO_4ypvliupZpXrCDTJZ1qc" },
 
    { id: 10, name: "Chandelier Earring 1", price: "₹1,15,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRRs1NNXq887gdxfRRFK5kesHPro5TH-XwY6d_JxYmPeCYuCdmzfQmPnQ7HigSHA9Pe7JnsKVM1QdO6iYZ0wm-ej-a0DNt0617MXBkUiao7r4_Fo5aNg6ZdHtW5Dp0nGbmDna6Mmg&usqp=CAc" },
    { id: 11, name: "Chandelier Earring 2", price: "₹1,32,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTOs-d8VbhRL-K-r6KhDc6EO31qL9HvZgy6WKlT-bH-gYMO7D493tfcqPwyNBh6uYU4DoJcde6zBSfbX6UJfH3JjFISB4KpnCyxmka-_lxcy_9bzclcS1QGL25felZ_j0vE1uYkYiI&usqp=CAc" },
    { id: 12, name: "Chandelier Earring 3", price: "₹1,32,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSWNTaBxRTuVJhcH2eN16rFAygmJH4tLIQdPI5r18piqOcFyLG_6o2L4r1ueS3jj7q6ML5rwq7WEUj2NQLojPlh62_8_VrYNjGeJLnhEyYh18wmTXSPmX1GXW2g8bOZn7hJPj-LsvY&usqp=CAc" },
 
    { id: 13, name: "Heart Pendant 1", price: "₹68,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR4ZBFvqflWDTZMQEYFMefiYXWyGsvB6Tp5Wr9kPGMmDFTHpxDH988fE7MIOA_stlqm-UZck1TeWDIuhH1nl6_Jwjbji3zUocSGdZosyPBB1mGJ1AlL7UaBxpLsFzCqcFn5IyE1ffTzmQ&usqp=CAc" },
    { id: 14, name: "Heart Pendant 2", price: "₹74,500", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTlTQ2U0Z-gBGXpQUu0nAxl4S8a19VmJWeeLdqIgpDSd_j4RhYHkwlgsYREcPd8vgyPzJIoWy7Xml6nbcjiJgj2fV1fInPNAeh2qKsAZoOqF6-rLFaLAY03oK8aIxvi7f700K4WAevQDA&usqp=CAc" },
    { id: 15, name: "Heart Pendant 3", price: "₹74,500", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS4eHoh27ZEMcCltkrPJtEmRLsqzvw5jVBMOt-b0zl554xt91EXQBUbOP0qzjm-cVE0DkHEWa71JAb3m4Mtnr95KX508y1zHLamsQGZjNm8YhlfotL6kuGkcDOFIKeSBHjgCu5V7eB9XA&usqp=CAc" },
  
    { id: 16, name: "Circular Pendant 1", price: "₹79,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSQT_NvZ0q1fztSj_iAPRA7kfUd1sU9QJh8Mwexj78TKxIJ9RqTSa6IR6GJD9rPl6SOQd9JzLudoHG6AyGr3GYkReT-LO_6BR9YhjDRXh1-AG1jUGeI3BjMPHPMGwsBTC44MLa3yrmOe7k&usqp=CAc" },
    { id: 17, name: "Circular Pendant 2", price: "₹81,500", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTT7Ua1prxhsL3OsQcdA5U0iZY4MKzdsz2m4-RragkLFMfzll7WdgdvUwEeBUk2Ei-1sNLY70YpLhoBVLk_JSjmr75_p15HpYG-KiVvE08SaJph0_uW2ebGITgpk62CI6GHxOa8AIb1rWs&usqp=CAc" },
    { id: 18, name: "Circular Pendant 3", price: "₹81,500", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT2HtSSjBLZIdalu3u3IdFHG69OIHJ1TxqTxSRTzfvcGlSloF2wx_FyaBfJpIYVDn7ma_L0pFN0O24R61YrftKTDF_JrD8vtvfwCVnlHqiFMQ1EfBe0SY6h_CYIyzuRm0G0tmSKBQ&usqp=CAc" },
 
    { id: 19, name: "Plain Gold Bangle 1", price: "₹89,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSFwkBT13QlDLun2m8butMKFrMgIYp0NPdLd-_W5vAptQgA95g5VY_sgz_j1bM8Wnp1Ca-IQEkNeO8yuVEYBBwx--abHdeAWvnPfTvKf30ZtQbh6Yc_pNgHIYR3_HwqTX45oe6dRWOKgA&usqp=CAc" },
    { id: 20, name: "Plain Gold Bangle 2", price: "₹95,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS4b-p-dl1Edr_jXK7DqhP5oAz_NwFadVFR6IbCGW30uNZKPMLUFCk_2VCG9FIR2oIFEPJxD549LbpZ9Qtg0uLhY64WVuZdP8a0le8A-8ncAUQ4zdYGIZU0Lx8NkJ6PHDBcJPzZjAU&usqp=CAc" },
    { id: 21, name: "Plain Gold Bangle 3", price: "₹98,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTfsA7JtXY9dd0Fk-rSMFwnKRX8WQfYUk_K90wKoaqWV7CuZgx64FJFVet7kLq0I3ZVgJGNSU2h0zO1BvnRxbh5U_gZTQRI9vteJZR5ufSTN-9D2tHSNBO3OXiInfaS_gPKXaCm51VD1Hg&usqp=CAc" },
  
    { id: 22, name: "Diamond Bangle 1", price: "₹1,45,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSsuAKrXzUCuA_nCn4nKKzaG3Nd4tXJaDvj4B0-ssAM8XqjVk_f8Myyo8l9nBftjr6dpRc050g3qQ_S-5_AJ6PkyXKAdCJbWVq_ti0-0K7pm2zCGmppbKJKWrrVy6bq_Hki6ra8YB2yTHk&usqp=CAc" },
    { id: 23, name: "Diamond Bangle 2", price: "₹1,58,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSmqOtiE6a6_1GDBtk3EU9fAaGpjGCNxI_q-Y45hhN-3FEuVHIAhTlQwxhOYCOi8hTxL7cwdVWIhQ7iO7dKgBfptK6Z1mxXRA-haPTSA4FG8V7ZhRePiapXB8XUSwKVAW7X_qAavQ&usqp=CAc" },
    { id: 24, name: "Diamond Bangle 3", price: "₹1,62,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSZBCdibUK_aE0-EKyZ-bwd7tkaHLfjk61fXox6zWLWV8AHizwiBp_Iz8rabX4naGy9boPjbKnWydNxOwqQdVfYrje5_6refmCkqJhvdnUKR3YkJBagfrWJDDepU_UqPw4ynzH0EneoUg&usqp=CAc" },
  
    { id: 25, name: "Charm Bracelet 1", price: "₹72,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTHYR0w1s7aZ-n3cziEgmZZuke8JxerKAbdJW8Ub1N6TZtxrilUhM6oDTjQWfAAT4IgW6Y9h4Kot-CvlgAubMl4cVgggSeE0Xf_QqmFXjnr3kOeX7lUyuzNYUbY-0FidTX0P4m-wICTYjQ&usqp=CAc" },
    { id: 26, name: "Charm Bracelet 2", price: "₹79,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRwp92bfkBbgQSBMM3GGr-DwLmLScpASLWlR7cAZ0w75S_UkD030_458D-YA3MNQ3II59A74FC-3oA_6RE_19cO-rVwLzKYFdR_hHHNxCYI7a_HRyj05R_faUrBHHU3_pL0UrxrBZt_Rw&usqp=CAc" },
    { id: 27, name: "Charm Bracelet 3", price: "₹83,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT148eKip1vaMFI_ESR0HIuSEOdOTPp6JDCiOx-D0m8s8uC47g07T2AFAmI4RXikw-ah020DkdGvYwclQnW5jHVyikbcxxPj-AfHMlYD_-Tpe8wK2Kdo9mcLY-9GAxKR61-dFJge3AFlms&usqp=CAc" },
  
    { id: 28, name: "Chain Bracelet 1", price: "₹81,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQAmaSytx1UB77ZHYJPkBiFNtEk5vknOgqSkRglFR3xlYIK0sJoDR2M0YqsDhsSa9SnYt6GkiQ3PMSA-ad_TCawMu8lxcWLoyEHcRlEmUfthF_BNu9XHhO2bPKVGuj_UpvWOZoyFbZhLRg&usqp=CAc" },
    { id: 29, name: "Chain Bracelet 2", price: "₹85,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRB5LbP7YRRV1WoJ5ewA8PqsJCdie59QYtoCVdvJpA2JVyqfAqkX-YnYKt84RV4Y4LowlxcxMkQnAvgZ-yHI2-mcB7JvPsyTNysav5z6XCVVFeDXPxUCVY-Mktuz1B7gkApTelAKg9U5oU&usqp=CAc" },
    { id: 30, name: "Chain Bracelet 3", price: "₹88,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2DC8UZjv8p2BwYS1a90wI-3GHcxkkb_opYV2ymvOUEp05V_1li-3Ijl-i14sXrEBL5DZZVbb6f_p-6VJZa2Dpx5lrqIZEujtvdUrE_-q0aFzL0ECMs6M_VDCE9Qyf0Jp3xeyQoSIoO9I&usqp=CAc" },
 
    { id: 31, name: "Gold Choker 1", price: "₹1,22,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTSR-tq3D9DOXXmMinvoNFhznAFQkyER3viIYvx-XmElnflgUxe_albOck1tYdpPqOq4THH8Z0y51ob-NtEUaZH76dvGNi-eQZONXH5XfbyK_kogcWnb4BTX9C6bsrE2sb4ocb-6kv0TA&usqp=CAc" },
    { id: 32, name: "Gold Choker 2", price: "₹1,30,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRJscAcbhB5es6weSPRLOMfgE9dxdEagufpCWcSkTt5rSPlniTANfQ7jb74tyFEhKIoun8QeL099lPFhY4ttJKo_KUgD-OrqIWYnNC-pktXaKDoUuwKWJtM971Q_U49kg&usqp=CAc" },
    { id: 33, name: "Gold Choker 3", price: "₹1,38,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSl8wZGacwnr5KUqZFDf-yC_uX8G85FkFuCF7ytRzLT3dZef-ZFJksOmQGemv68GUjU6L9yaU-i0LLO5mFEgG8GrPgVe9nnnde39hDlR3iLmU2GnbhIbEHjYTgV8OBZEy7l5cFeqoh6Zw&usqp=CAc" },

    { id: 34, name: "Layered Necklace 1", price: "₹1,45,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQGBm42A-lWh73DUNvEVegSvYb_LLkYzYpVwaz-Ur7ZLY7Ho1o2HfgPUoS-kAovCIqa2skW5lG3ufLEyTc2n2fxpWQBKOr9aXLuxeA88w22kbVgrKt8pwHpcoS_ma3pKGobXQE9YZRIlw&usqp=CAc" },
    { id: 35, name: "Layered Necklace 2", price: "₹1,58,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR5lkG0kHku0LolK4_-8s7ZkcTpd5_CKU7sVzpQubg0UBUK6edmRIBhtnZrMCRrYM2GJkwV3SvJeDD2uxGzTV9p0rhjNPSPybPGPP180EEhgmcEVczmmYAMJjQ3fUSFyKZhvf8dcg&usqp=CAc" },
    { id: 36, name: "Layered Necklace 3", price: "₹1,62,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTqodhK4NVZCNm3MnafmM5KezFbKzNNOFcMBEStGNHyA4ekn2fvCi3hQwPw3JsJRuiFBf120vk8Ziin7_dhw6aAfw0BsytnV8gNX7suIOFMoL2dsRAHpsh5FaSqtu5d7cLpZgWAQp2K4Q&usqp=CAc" },

    { id: 37, name: "Plain Silver Ring 1", price: "₹7,500", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQBVrBvMQHAy1iwKntsJcAk7Ho0qfhZwmOB-1hq7eosP17NRgb8_bCK5-15P_ZH-ZkhlnG1IvmtOJe9wWDjalnHo2EAqjIOponPYi8GJDYUr3FfQ2RHL_s3sQ" },
    { id: 38, name: "Plain Silver Ring 2", price: "₹5,200", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSTPAyE7YlmsgSXzJglm5po-MxPdInvygwivQEb8Z0YV1gY4VzwiXylZiU2qZy8WiwQBNvG4Zi_5eCyYcKp7GbptZnialx0cU-tYiwNnYFAS1rYBaDGUMsbew" },
    { id: 39, name: "Plain Silver Ring 3", price: "₹9,800", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTB9fYgsnFN3e76V8cNfrCPuihaE5r0xATwTwgVjKHVt_2ambYElHSvJ-W2y8i2Lj26ycr7iFYqFKYRbUp3qL-UBMcyiDyOACfs7kS8az0r0IT1w0_Wb0p-MEQ" },

    { id: 40, name: "Design Silver Ring 1", price: "₹8,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQoAkMx8_7B6F0SWxAeo94FRyUV6sQ-EAP3thCc48EE5GNy5ZjPmb_fgvsIa1wbG7j0jcvUtFYvgr4JzBOHtm5V1TTn_FxVpQ3o114XWfzvB7wUU5jQ1QzE" },
    { id: 41, name: "Design Silver Ring 2", price: "₹8,500", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT0PcWgBX_IbbqEJsPXObFPn_lAemPfEZMeboOVj-9vnAYvC1lKWgNz1MjjpYkvCCFMA4_BBxnne4Xx9giVLr2CiwdoK8hnKWp7y4-dau3_7wagzv8HzelgtA" },
    { id: 42, name: "Design Silver Ring 3", price: "₹9,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT0PcWgBX_IbbqEJsPXObFPn_lAemPfEZMeboOVj-9vnAYvC1lKWgNz1MjjpYkvCCFMA4_BBxnne4Xx9giVLr2CiwdoK8hnKWp7y4-dau3_7wagzv8HzelgtA" },

    { id: 43, name: "TAG Heuer Watche 1", price: "₹3,50,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRknEkGSo8kSRpB2dG1cYAOv1WVp85kGUIUrg5gp_qRTb5X-E1G9gDinbZvJP5p4kwVx7jmChCMjULd7pUJQuS79bkVaG7RoP03V0cymsIoOrCbi4ikHReB" },
    { id: 44, name: "TAG Heuer Watche 2", price: "₹2,80,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQZ_AduQcly7U8lpXXlJLLx-EV_BWdrB68s1nYleR7dzygtHhkn055U1B0JvWqbgBfeAEeJt7N7ZfVf5-klciFoSBIbN1pzOqdHiC6ZkBTmTa6vPf6W8uRM" },
    { id: 45, name: "TAG Heuer Watche 3", price: "₹1,95,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSvsLsYkdWaNOMeRIctO5mSHc9mf-7pDw00CZH9J4SjCxz0acczsGdKSDGgM-c2lTwOSpohDB69ho0blFCaeMbB_YXAArHoOrhpYhlxf0ah" },
    { id: 46, name: "Rado Watche 1", price: "₹1,55,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR0_I9VcDUahq54Ih2MRHfQHOYT68g2Q7zb9Xu6-u-nnLqgNfZq7qcxzdlecdfZLwu4nLRG5ZrILN-5lMPECdvB6lLZo9CkShhR6BPnFlKC-RQvdT_jIU74" },
    { id: 47, name: "Rado Watche 2", price: "₹1,98,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSaKWy8Dcw7dNT6DqyIQgtKrR6Wg3M-Fu5EznQtYtb4sjyItcWhYjQWoJN0SyToVFqOFUWI0qsDvu_Amnit-GFOOGDwMC9_raZv_nOIGmbQjPg-pvLPvHyN" },
    { id: 48, name: "Rado Watche 3", price: "₹1,60,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT8p8mFC55dWUIAPtv7XS7y9Z08an3G-0iNERoQeuyBWiVQrPLDutEuYk0wGeI7wzjUzlfzx7vBBCrwYqq99wW7GQmiprISYD52_cBS2R1lQN1VZSsY8uDC-A" },
 
    { id: 49, name: "Tissot Watche 1", price: "₹75,000", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRqrjQiOFbxi8KltAFHhziY0XMfwRD212gPNh_4qoY_1skvTy_o9hkOQPwbRD-sXbVPFnifbHRBNmx749LxVOmkkN6SpO-sZJg--H01gANpb-NWSRJ-Ni-uCDc" },
    { id: 50, name: "Tissot Watche 2", price: "₹82,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSDiI8oVD2WDtsOg19__qOuIjR_v446lWQ3UFz-RbWrECVQevdWUfs6OP2RJnF8N0Ir8sVmLuQYtL8Eco8UXuCVDvb9I46Bvkzfj8h_3wsN" },
    { id: 51, name: "Tissot Watche 3", price: "₹98,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT-qyIg74mo7C3WMBBWmeJjk0Rl41yiD7B7MxY9WuCy-BeoqmmqWlQmVPSHGNn5XOr0-lqZNVNTPJ4kYLZrjS0OYABG42ose3X-EQAxBvBCX0TDkcBM5UBx" },

    { id: 52, name: "Fossil Watche 1", price: "₹92,500", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQAJtHD-e_D7Z4kauymn2u2cLFhmSHzyiDzKcrRk4NEJDQv-WX_SpccakDXtEGMR7PjTQQRdaU45oeYRd1PIBiTpp5EzQJZfxGaU6WD7bgqJqBqHX7XnOADgQ" },
    { id: 53, name: "Fossil Watche 2", price: "84,995", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcT9Rm2GoOcS1NOctLvvUuQdH0W93S8LQ4LzyypPtD9d1xZUpv8foLc-erwiGRwYAG8iJbv7pygTiUvSTBwE9SNyYJduAEKJggG4M2F4s41XRLwyYciBvqNN8g" },
    { id: 54, name: "Fossil Watche 3", price: "₹80,995", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTjwZnLymiQdwiIXvKkvvYwutrqfWKDSHwRDTg2l9Ny2gCiIMJlRmAf7nw0WagfbCESpf9Cq-p_F4VxolP_2dk51bBalGmt_F_rWmyyAF9IwxIXxeyVkoGGYw" },

    { id: 55, name: "Birthday Gift 1", price: "₹85,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ--2dA9J1UE8ORoBQHI-oYmon1CMcT9eXpMMqY3N3w7WASzS2Tp1YM7pP8q7yTWE4uAqM4CpoG9ovuY3u-P_vqI03b4xhWzB6fV70qSPwPfEwK4TL_pdlGx7bOyApgitAbY0cqi8c&usqp=CAc" },
    { id: 56, name: "Birthday Gift 2", price: "₹95,500", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSLntO6C-qPAQ2o5ZNOV8eiYUI21odFk6Hcr4X7EU-hO7VZSy7EjIM_5YwglFet8cB5fItVt_S8ZcmJ_Y0KGsftZrB6POYe7G1suGUCPAojE1jabHpqT_7RLg" },
    { id: 57, name: "Birthday Gift 3", price: "₹98,700", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSLntO6C-qPAQ2o5ZNOV8eiYUI21odFk6Hcr4X7EU-hO7VZSy7EjIM_5YwglFet8cB5fItVt_S8ZcmJ_Y0KGsftZrB6POYe7G1suGUCPAojE1jabHpqT_7RLg" },

    { id: 58, name: "Wedding Gift 1", price: "₹85,000", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSA56Mt-MLlZgmPD1tzZLbt12zZlzwDwlSirX1B10R-yfn9HoqBrzQythjAGniNLQ3HvZyebzPnaf1yzFyB-OG6ZI9v8b8z-a60HwN1NB5HkXUNh9tRalep" },
    { id: 59, name: "Wedding Gift 2", price: "₹1,25,000", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQkCnkyheGzVlVEOMM0U3NFUqRBueQhO0AOQMwThyRUkAMsbK1Y9UasostsEMXHD0fMJk7sZcC0orCSa8UM6iYIgdDeQsqDKbhicWy4OCjmrhUgJzqhfmjBpA" },
    { id: 60, name: "Wedding Gift 3", price: "₹99,000", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ7SQWqNgvrjoNT0Mtjgm8ucZDZqJ29Dr-Lu5cb_Di2yYGZv3dzBTYJzEZc1zGLmwnqw8yGfIEec7ynucic9tWE0P7NvTtE2EzERe10zrVixFdsMCxfUaIj" },

    { id: 61, name: "Valentine Gift 1", price: "₹89,500", image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRUNh3XFDoj06uDq3TvI_6RnUVNoWhgPENzf6vNltmtfBqQtanPcluEZ_tOdgy_mpD_Vh02qBgnXXz8uLqgscyOI1xtoH9W_w569-ZRdKSR_FlcPbYYP5gktw" },
    { id: 62, name: "Valentine Gift 2", price: "₹1,80,900", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRs51a5FsAIiv_vNbhLMHs1KJ45IQW90ffzzJ9KJV0ixXiQ29pPDX4X3oQvZeLSRmuX83bs8EZ_NnmiKoPBIAqtW94O6Oe8nALLQVn6Os_Xbpo7hqS-77ik" },
    { id: 63, name: "Valentine Gift 3", price: "₹96,300", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTmRyV4gW_uvtwDAHhvvXRMd4CKgYPx5mE0vN0UQ0bD-N_MWkXHoV_eM4SoKHFX4a85PbFTtWgEEq-ZdQ8xzkLLJPZkx_M8B9FQP-rBaPcHEd-0vJjOUPmm" },
  
  ];
  const categories = useMemo(() => [
    { name: "DIAMOND", subcategories: ["Rings", "Earrings", "Pendants"] },
    { name: "GOLD", subcategories: ["Bangles", "Bracelets", "Necklace"] },
    { name: "SILVER", subcategories: ["Ring"] },
    { name: "WATCHES", subcategories: ["Luxury", "Premium"] },
    { name: "GIFT", subcategories: ["Occasions"] }
  ], []);
  // Generate suggestions based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setSuggestions([]);
      return;
    }
    const term = searchTerm.toLowerCase();
    
    // Check if search term is a product ID
    const productById = allProducts.find(
      product => product.id.toString() === term
    );
    
    // Get category matches
    const categoryMatches = categories
      .filter(cat => cat.name.toLowerCase().includes(term))
      .map(cat => ({ type: "category", item: cat.name }));
    
    // Get subcategory matches
    const subcategoryMatches = categories.flatMap(cat => 
      cat.subcategories
        .filter(sub => sub.toLowerCase().includes(term))
        .map(sub => ({ type: "subcategory", item: sub, category: cat.name }))
    );
    
    // Get product matches (name)
    const productMatches = allProducts
      .filter(product => product.name.toLowerCase().includes(term))
      .slice(0, 3) // Limit to 3 product suggestions
      .map(product => ({ type: "product", item: product }));
    
    // Add ID match at the top if found
    const allSuggestions = [
      ...(productById ? [{ type: "product", item: productById, exact: true }] : []),
      ...categoryMatches.slice(0, 2),
      ...subcategoryMatches.slice(0, 2),
      ...productMatches
    ].slice(0, 6); // Limit total suggestions
    
    setSuggestions(allSuggestions);
  }, [searchTerm, allProducts, categories]);
  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
  };
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchTerm);
    setShowSuggestions(false);
  };
  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === "product") {
      setSearchTerm(suggestion.item.name);
    } else if (suggestion.type === "category") {
      setSearchTerm(suggestion.item);
    } else if (suggestion.type === "subcategory") {
      setSearchTerm(`${suggestion.category} ${suggestion.item}`);
    }
    
    setShowSuggestions(false);
    // You could trigger the search here with the selected item
  };
  return (
    <div className="navbar">
      <img src="/Screenshot 2025-04-15 193229.png" alt="Sarathi Logo" className="brand-logo" />
      
      <div ref={searchRef} className="search-container">
        <input
          type="text"
          placeholder="Search by name or ID..."
          className="search-bar"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />
        
        {showSuggestions && suggestions.length > 0 && (
          <div className="search-suggestions">
            {suggestions.map((suggestion, index) => (
              <div 
                key={index}
                className={`suggestion-item ${suggestion.exact ? 'exact-match' : ''}`}
                onClick={() => {
                  // Handle suggestion click
                  if (suggestion.type === "product") {
                    setSearchTerm(suggestion.item.name);
                  } else if (suggestion.type === "category") {
                    setSearchTerm(suggestion.item);
                  } else if (suggestion.type === "subcategory") {
                    setSearchTerm(`${suggestion.category} ${suggestion.item}`);
                  }
                  setShowSuggestions(false);
                }}
              >
                {suggestion.type === "category" ? (
                  <div>
                    <span style={{ marginRight: "8px" }}>🏷️</span>
                    <span>Category: {suggestion.item}</span>
                  </div>
                ) : suggestion.type === "subcategory" ? (
                  <div>
                    <span style={{ marginRight: "8px" }}>📁</span>
                    <span>{suggestion.category} &gt; {suggestion.item}</span>
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {suggestion.item.image && (
                      <img 
                        src={suggestion.item.image} 
                        alt=""
                        style={{ width: "30px", height: "30px", marginRight: "10px", objectFit: "cover" }}
                      />
                    )}
                    <div>
                      <div>{suggestion.item.name}</div>
                      <div style={{ color: "#e91e63", fontSize: "12px" }}>{suggestion.item.price}</div>
                      {suggestion.exact && (
                        <div style={{ fontSize: "11px", color: "#777" }}>ID: {suggestion.item.id}</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <a
        href="https://wa.me/9606610568"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-icon"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
        />
        <span className="whatsapp-number">9606610568</span>
      </a>
    </div>
  );
};
export default NavigationBar;