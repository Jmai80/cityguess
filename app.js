// ===== SUPABASE =====
const SUPABASE_URL = "https://jisleyrtpojsfjtlbplp.supabase.co";
const SUPABASE_KEY = "sb_publishable_ts0hUrMnRc00kDfzeAZXsg_SZBQeETG";

// ===== VI BYGGER RIKTIGA LANDMÄRKEN NEDAN =====
const landmarks = [
  { city: "Paris", accepts: ["paris"], image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800" },
  { city: "New York", accepts: ["new york", "newyork", "ny"], image: "https://images.unsplash.com/photo-1546436836-07a91091f160?w=800" },
  { city: "London", accepts: ["london"], image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800" },
  { city: "Sydney", accepts: ["sydney"], image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800" },
  { city: "Rio de Janeiro", accepts: ["rio", "rio de janeiro"], image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800" },
  { city: "Pisa", accepts: ["pisa"], image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSEhIWFhUVFRUVFRUXFRUVFRUVFRcWFxUVFRUYHSggGBolHRcVITEhJSkrLi4wFx8zODMsNygtLisBCgoKDg0OGxAQGi0lHyYvLS8tLS0tLS0tLS0vLS0vLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tKy0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAADAAIEBQYBB//EAEIQAAIBAwIDBgMFBgIJBQAAAAECEQADIQQSBTFBBhMiUWFxMoGRFCNCobEHM1Ji0fCCwRYkQ1NykrLh8RU0k6LC/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDAAQF/8QAMREAAgIBAgQEBAUFAQAAAAAAAAECEQMSIQQxQVETImHwFHGxwQUygaHRFSMzUuEk/9oADAMBAAIRAxEAPwD0cCioKIq04CK67OajqCjKaVsg11hS2MEWuhaaooqilYw5VpXBXdppbKUYgXLWZFEnFPvJFOtxT2ToELkUVWxS1CYxzqMrHM8hW5m5BNLe3An1YD5GKFq7gBoGmZUSN4O2c+mYoTHcTDAmOQNGCBN9EBvpOR71BvsTAA96k6rcvT29aDp9OWPiMdfpXTHZWc0t3Ra6bSYzHLPrUW/ogrSo/wDNTkaBzpt9ASKkpOyrSoZY02JNdXSCJPOpKWmA50PUtiCeflQ1NsNJIg3LW4kLHrUnRWGWQSY6VIRljpQbl+QQOVG29jUluK0wUkTVdxe+h5cx5UrrAEnr71Cu3ZqsIb2SnPahl66SPlUMWqkNSNXWxB7ge5oiWPWniukUbYKQMj1ppohUU0kVjAjXDRprhAFGwUDVaOTigtdoT3q1NmtINsrlR+8PnSo0wakbZKTGnBhSivNPSG2zRiKEEogoMJ0PRUuUCKMiUGZBxcrpemKgoqKKR0OrI14yMGmBqmXLNMe1TKSA4siPd+VYDXdort24RZIVZba0CYE+KWwuM8ic9OVbjUWp3J0IIPpNeb8GRe+FswWRLhGI24bmSdszBpM0nFbGxrU9w9nXuUN06htocKRLhus4Cj1z6GrO1evBgneK7FVYLKmTMzBCnlPXNROAaG5b07Du/vGvXSFLYIO0KC0wAckD+bpmi6QMqFbloW3tSwKEMIZXaQQCSMGRJ6e1cuqXRl9Mexb6fiILbbvmAD0ExHPIPPBn0NaLT6dRyFYTgasdHba58JYg7gS4LACB0jcQDHmT0ra8JtXDaQv8W0T5nyJ9SIPzrpxZZStMjkxqO6DayypHl7VFR88pipl/TOYj50PTZJWIiuhPYi1uDv6kxAB9J5fWq25qDyfB6HpV5qtOYHrULUaJpELuA5imhKIs4yINu05kzINDOkboce9X1u0IiI9KDqtCYJUwfbBpll3A8WxnivqTQHar48K8GDz5/wDaqW+jLhhjlP8AWrwkpciE4uIEOKcsGgAUt9VojqJBxTT6UEXTS7w1tJtQQpTCKW810SaJrGGaEwNS+6xmZoe3zNZMzRHFul3VHLCm94PKjbBSBC3SqSLnpXKFsNI0ymjKDQpo1pq85npI7NdDV1qaFoGHzTg9NVa6LdAIVblGV6ijFFWlaCmSQ9PDVHWizSNDplPx7ia2JMgHbuMmAOcSfUj3/WvL7Vy8brva6ggEIxkMQSDI5QOecx87jtDqJ1Vy5eiQ11VUidtq0t2GUf4AxJ6E1C0upubkI3H/AFEkwYUs4kXBAALQRAgRjNQyTseCrcn2DcKbHS6QQ3+ztsm4kEHaACYIHTpS4BeNhjvKAkgsWt3LUkd5tIJxPiAPOYmByqEL1222gDbiomfFhyzPO/zgJPsQBQuGdob7aRryPuL6kQ1zI7sjxIJ9So/SKiyiNLqNct17ewsg++YqAQrArbU7jAHMkyRz/PaWXwAJgCM55eZ86wbamy9y8Aptd3ctW1dQfG1wgeJCBybB+Wa0nAtS297bxIAZSplWElSV9AQPaY8qtgdOmJk7ov1uedBdPFIru6ihq6eRHmCd+Qp6NSZAaGx2n3rczcjmpeOlHXI5U0iafbxWfIKW4B2Cg1Q6zWAmCMGc+1XXErTMJUDFUj6O68eDaPWr4dPNnPm1ckRO5VjK46VDfSkGKtrmnPwdesdP61P+zLt8QH0g1fxdJDwtRljaAOaW5fI1b6nQbmxJ9unzqHd0JB29etVU0yUsbRF730oqXGH4QalWuFPE4p7WjETn260HOPQKhLqVt2TkfQdKayMR8NWei0oBkgn++dTD4eaz+dZ5K2QVivdlK+gbaGg+1I6WDLcv1qz1d4cjPtyqG2oAIKrnzNZSkzOEUPt2zHJR6ZpVJW85zt/MVyktlKRMFPRqEGogNcx0EhWroNBANdzSjWS1YVwmgK1O3UKNYUU8UFWooeszBRTppqtXfbPp5+lIMeX9o9OxvXzBYf6wJgme87u2PT8bj2U+tNs32XcqBWKafT2wA9sywFgOFk9Atw5x0qLrdSSLl143xvzna7PtgL0xMZB5CaLrNZcH2xbRhle1btYBKNJ70GOZ8DZ5cvPHG3udCWxaa8953UQe7Uk+JV8X2e6sAGD+8cD5zTOy+mXT6W3aNsmLgCr8WT3SrLAEfE3P0rg4hqRdulR4F0/gUgmLsIAzMPi8THHt5UtHxy4fsi3LYZrpcXLkZWGKrt69DPXypbGJvFNCrdy9lR95q1uOYyR94SQenMRHnU7sajOLbt8SWhIEQTeVLhK9YznHOKBw7iVu8LbISpL3AiPJ3G3EncJ24CnM+nWr/s0gW2VAjbsWDzhUVQTGM7ZBGDTY150Cf5Szda6gowE0wpFdlnPQgIpt16OpppShYaBWyfKiqTTGMU9GrMyHMcVX3+JqjbTViVJFZri1oh858vSqYYqTpk80nFWiw1FxWXcpAJ6103FxJyOdUnexEe9FGuEzGfKr+E+hDxl1LxdSq+Wah32BYtAE4nzque4SZ5fkAKK9okCM0FjSD4jYb7SPhE+4GKhXLa7pLYPpmpf2Vo5ioF60RzifRv8AKqQroJO63QU6iPgBpfa36CPWhAiByP610XgMj6H/ACpqXYXU+49dOXkkFvn/AOKcbQU8oHt/nTrOq9AJ/l5/OjLfJGQOfuKVtjpRGKlqPxfVqVSNw8h9KVJbHpDZFdUUOK6jxUxwpmm95XWeaHWRmOL04MaaK7WAEU0VGoCingUGElK1K5cgE+QJ/Khoag9oXcae4bZ2tABPkpYB4PQ7ZpJbIZGHTQhf3hUBjZjcR8PfahyTJ5AFfyqz092yzXGLodzswEzmXMz/AIqq9EUW5bVQvivFWPxMUFpWPi8wWWfSKbpNXfZNL4jLah+8O34rSuoAGMYPv9K4NSR102arS6ixDDvEkiMsBPiX+KOgqx0+mRjvEeEYIIIGTWOHFNULeqYEN96otAqYRCXOR1O1PzzUpOMKLpDWV2rpReZ08Dlwm8oCIMZwZ9/Qa0bSydxfgaW7bXUEdyjgKAOTWpcSfOFkdYq77P2/jbMgi2RGPuy0EZOM8v61Uafiq3ECB/3tjvWt3uiNKR3oyD0g7j7VoeE3gVIgqwdtynmpJ3QfPBBkYM0+JLXaBkflJ4anhqZFJlrrID94rhehU1xWoFjmenI9CxUixtosy5jb2oCjNZvW6lrkzHlIrQ6zSo/pUPTaPb6/SqYpRir6kssZSddCit6cmPXlzo1rTGfhaPMirx7SjPWuT+dVeZsmsCRDS2eUR8pn86JbtKpnI/SpaR5UcR1AqTmWUCMrjzn2qpv6UsZQfpmtFbAPQVDu2trkrGedaE6expwtblC2jb+GD5e1PXSPHwj/ADrRrEQRTltg03jvsKsC7mYGlYefyxUm2piIq7vWajlD0FHxbN4VEYKfKuUcq/pSpbDRXtcppelNcIogYga6GpkU4UQBFNHAoCCig0rCggFFUUO2akClYyEsVD47b3ae4scwB89wippis72zuMLSbXKqbgDgGCZGPEMwIOBzxU5vysePMrLHDRauS3nfuAn+e0Ag/ICp+js29tkBkkcxuXHjJP4ucAVjLepEMQiT9n71SRPjLbRJ57ZIHqTVlpNaRctju12HS944KGe82lvkvI9TFcNo6aNxp9CCgEfiB5HMBv60n4YjKwIHjAVh1I2gR+dYnT8XZbNpzp7W97pVyAE2qNuQY5+Idf1xc/6R20OoJN1EsFQWDFw5ZgvgV9w5xIAkY88ByXUOli4vwXad6Y3MluOm3vbY5ehJxyzWh4NZhN5BDPBaTPLln6/U1DTX7iVBW4U2llHgdd4VlGTtYkQfw4NWnD7ysg2nA8JBBBBXBUg8iKrgXnEyvyklaeHpoNNJrrOexzNQ2pjmuQfKmSA2HQUdYqGs0YKaVoKYR1oVx4ojTUe4D5/KsgsewJGIqPeIGIpt3WRgDPvUfcRJYzPkKpGLJykg4OJWmvqWAkxTbVpBykek9faozW7hmAM0ySbFbaQS1xM+VSbep3ZoVjRmPFn8qP8AZ/atLT0DFT6iF2jLcNM210LU3RRWPa6aSPTQopMRQCF3ilUffSrUayrNICmCniqEzsHzpbKVOBrAOpR7ZoIauhqDCSiBXQKArUQGlCENVHaKyHW2pGRcDj3TNXANZLtneuK6w7bBbLBUhTuBMnfzMiABI5etTyvyseC8xFtcJCBrfMpZs2p88o3+U/Ori3w0buX+yVen+7Cx+tZdtaFDHc7bbyWh98TuVwPvB4vhExu9DVg3E1Q6n999wUCxef7zcQPCN4kCcnER8q4nR0qzTW+FJCgrO2SPcx/T8q6eA2yD4cs4djyONx5jNVOl40C9i0HvhryBxkXNoMkBi+4BoUmPzzmbou0COgdNSpUv3S95bALNnCgbMxOI+tDyh3KzV6Pu7hNs74uDeMHYbVm4yhjzBjuwJ5bhHOtXw6wEtgRB5t6nlz9gB7AVWW7W03WI3b7jFih3hSUVI2wGjwzjdzNXNq8rAMpBU5BHIiq8PGpMTM9kGBFd3UI0wmuujnsMziuI1Rya6tGjWHNLfihbzSD+lCjWEVjTmyIIoe8+Vca4awbK65i5CmR+nzqQon+ldVgDhYogf0qjkSjEYVHWuo4AxTwRSYClsejougUi5pgFPIrBOE0t1KuTWMdmmEV2aax61jDhFKqe72m0ikqdQkjnG4j6gQa5R0vsGmPpVzbXQKYmOinhaaKeDQs1Dlp4FNFOFCw0OAFPApop4NAI4VmO1fDFv3QhMfcPmJiSY/Q/WtPWN4zxO4uqdZTEW18DGQ6FgCS3OCfSpZWtO4+PmD0PDEP4R4tUx+kAf9VaBOEKe9lR43BP1dqznDOLktZVGSbu+5a8DZg+M8/5evlU3TdpptC6L1oIbndgm24LOJwJuD1PKuTY6Ny7t8Ftcyo8K+HHocmozdm7QRYkd2zXBnHeELDAHAInBo+m4sdzWx3TMiyy94VKgrILCGjGc1NTXblnu5DRGx1M8uW7bPKlcUGyhTh9yzc2IJBNxzDbBuvPaLyBj8TGcxkCJrVW1AAA6e3z5VFbW25liUB6spA5iPH8PTzqUDV+HjVkszuhxam0ia4TXSQHbfaksUM02iYMSKbvpk1ygEMt6mPd8qZSrbGsILlcplKsYdXaaK49wCJIEkASYknAA9TRMEpE1HuatFTvC4CCfETjEgx5mRyryLjuvuPeuzqtRetNcJtqq7O7Q42sConJMR0AJyankyKCK48bken63tFYtPsdxG2dynd4pjZtWTPWqbUdvLQIFu07jOSQnKOQzP5VgFZ1ythgD1e9c/8A2PyBAo9ldSy/dpbAPX4h9VeuZ55nSsONeptX/aBYX47bLictbEf8zCs12s7X/aPDbLCyVBiR4ieZJUkR5Z9arNSL6wLly2hIwFUn57djVE1Ojc3IJ3YU7sKDKgg4gdfKr4Mzu5MlPGuUFuVZ4owxjHrFKtdY7PyoPg+p/pSq/wAVj/2QPh8n+rPRgg86cEHnUW1qkb4WDexB/SiC5WOdklLQ86KbI86iC5Thd9aG5tg5t04WTQRcNFS9WtmpDthpwFc72kHoWah4FYrjfDg+ovXNz+EKwAONwVF+kO30FbQt5CsK/F2Zrk2G8Z5rcQgcvMDGBzj5VLK1Q+NOw/DeDgGyc+Gw55mQfvSCPov0FSLPZxTbVDMBnJzyO1YPvls+tO0fFvhPc3cJs+BDzBE/vB5nFWtvigiGs3hmCTagCYnkxzFcrgjoUir0nD7F+5qnt3Q7eOxcAgmdyhlcnriKfb4AUa0Ub9wjWknqXJmSPYR7DyovZa2unF7e5Y3rz3FPdXBhm3RAUyR7/SrtdVakS4H3hcz4cSxiGjORQ0IOplNwrTXUdbTb2QKtoNumdrXNxacyQF3Scwvma0pWMRAGAOg9qhLrLaBrm4MF3udhDmDuOFWSedRbHavSOCwvoAOe6UI+TRPyquKUYbNksu7LU1wmqe52qs9011chbq2isjdDXAneRz2wSw8wKrOL9vdPbYpaHfOsgwQqyDBG6CT8hVXnhFW3sSaNVNcrH6X9oFhjF221vzIIuAeUwAfoDWl0etS6N1tgywCGUyDJYEcuYjlzzmOpx5oZPysBLrqrWZ7U9rLWjBU+K6U3KnTJhd55gEzy/hNY7h3b/UPdtm4yC33ibwBACTteZOMGeox6VpZUjbHrGynbar+EcRXUWlvW/haY8xBIIPzFVHH+1LaS4Q6rt3Iiy0klhuLbYBwOk0ZZFFW2NGNmmIody6ogEgFjCyQJPOB5mAcelYN/2h3Dd7lbK7owNrSWidsM4jGcmsr207Q3r122rjuzaG4fCpVjBBlGbyU86k+Ij0HeFpWe0CvM+0eouDWXULvt3YXe5A8IIhZgCq+x+0G+xCNcVQEB7x7qW1JEAklU6nkK7Z1PfN30rcZ/xKd6tGD4okjEVLPm1R2tHTw2NJt3YxLMmScyYkDl6k9amcItAXWA/hP6iuW9LOcTNTuGaaHmR1HL0n+/euXmdUtgXG+HvdRQgBIacmOkVJ4RomS2FYQdzGAZwTPOg9rOIXNNpnvWwCywYaYiYPL0oHYnjNzVac3bu0NvZYUQAByqqvR6HM61X1JHFuCm8yncFAEcpnNV/au0bVmxBnYe7JjmNsz/APX86B+0LiWpsJbOmcqzvtICqxI2s2AQfKga3Vvd4bp3clrjMpYnmWCtu9qtjg5UnyFclFtrmO0/FX2iLgiOg/70qyzWc8j8qVF8A+/7FPjfT9zSad9WpMadkOBK3xkc8EAH61KXimtX8F/lMh1YY9zzqz4LoFtvdPei5udjAP7uWd9hycjePLlR30x78t3o290fupz/AMe2eXrXgPj8sZtKqS9Ud/gRcU3f7FV/69rFIm3qMmB93bYfPaTHvUS9r2ld9u5MbQDabkAIgrygDEetaviNqXtRdFvxiVJg3AGU7QOvUfOn6u2e9tRcVV8e5CQC/KNojMQfrSf1HLJR1JPZvm+l+/4D4EIt6e66IzKWdX921mSlwtH3joyAAxvHuI9zUm3e4ir7Nr4UNu70suTG3cyjxdY9RWguWs22Dsq22uFl5K4IcANmIBO7M8vnRbRPe94HlCiqFjEhmJcEc5BA/wANQ/quZcmuT796+nux/hov2uxmxxrX7S+y4IZl8RUTtLAkABjGJEDIinf6Sa0bWKt4/hju85AA2sojmMGOdXlxHCwW3NvuMpIAADbzbUj+VSon0rux4SAJkd508O1p24z4tnlia68f4nOS/N1fVi/CQrl+yI+n7ZXxi5o3kdQUUD1aHMVC0tlmt22AwjFsQ5YNLY5QIIHrVnq8JdnohgRy8E85856f9q3TgKiqGG5REGCYIAAGcY9M46V6XC8TLMrk+X8HBxOCONrSvdl/xDQ7wjqCkAEBh4hzmSCfyPWasLS95YGwkYgtBTMYI5SOXPyrtonZG4HHLkce1SuAlhZt4wRPPz+VdnY5K5g+GNtlGYG4o+EMxORzJPT4uc8usUTRyDtuECdxUHb4gCIgdT4gPl60TSZ1N0xyRBAg+s596l3DbNxZAm2rHO2VBI+nI1uZjK8esE6TUHYoud1eKmBuSFYKQV6zEHy9ZNeTZNti1wHY9tQsZcMHYt6bdgEevpXtna1EGmv3PhItnxTBA2GDI/4prwm7cTdCHmFY5xMGQBA6z/Zqbhb3RPIGbWnZu6BlB5yd24j5eA/lV3oNDZvWix7xCr52lQHGCFKhfASJG4TBkw3KsgXwB0OyfcT/AFNWVm54Y6yCo9euOuJoSio8kTjXVGl1/CrCIL2/Ud3tuOxVEDKsL3SQ3xMepwByxzqVY1h0d/Srb1D3rW53ulUKptubAAVBIkCW58z71jL3FNQQbZvXNkwbZY7IBwCnIxA+lSku6rumcX7m1O7le9uCFueFDHwx8OAcSJA6LqXNLcfSnukyb2ze9qNbda1bd7Z2BGAkGLaTkc87qh2uDaqM6d/hjIHTlkdaLx3R3LKWrg1ZvC4M7XeFPQZbxAw2cfCapDcLfESemSTRlkbVmnFRlTTNvwc6u0gty9tZJP3jrzgHCGOg61F45ZuXmSbloBCWLPcCbiQP4mJjn9etZDYPKmOschSXY/iPTprYub3CdzHdqdPBJz9oUtmZyMzUd+D2gf8A3loDpAd8dPhOetVamnh/75VS2uRPV6FivC9N+LW7sQYsXRPXqD/YrY9mNMluwFttuUA7SVKkhmLZBgjn86wdy2ybS4IDqHU4gqeoP69RV12Qe4191lgvkPFEEAQOuCD86WTbW5XDk0yNrpJM7Rkxgek+mKPpbRF0TI54JOJXnH0ql4zw4jS6jbubxW/CDJKb1MlVnnM/WjdhmKWDbII23WleW0khsjpgzmMVlj2s65ZN6L3ia2DbP2jb3fNt3w48x1qp03HeHWQRbuooOYRHifPCxQ+0etFy06i5uCShGPC20EDA5wR9a8y1Wi2Durg2tIQmN3j6cjBxnB5VSEE+pGcq3o9PvdrdAeb7o5fdM36rUftC4vaVbtlSUG54EIQu0y3occueaxQ4AFsLdtbrkgsTiMiSAohuSkg9eXOtfwi8PsCW7khms3VypABG8ANPIkTAPODVIrQ1KIG23TRgBrR/u3/+W4fzmlUfvCuM4rtd+5w6mbHgHaVmu7G2Itwku/RG7wEkseSgO2PnIkmr7iFzT2ZupqUl0KG7v76VLiChtsQAYbEEyx8oqivX7d21dsKFbc4YIrR8LSMDLQOh/hPtVbZ0ZtN3F1fwC26vnaSd0/yuJPLkZxnPmeFibfl5+/1PSwynOo60q7/QLr+1Re4hR3mzdZlZiSrAQMqD4hKgw04J5UXgPaK7e1NoO6A2nJkF9t1bm7cuySFbB54+cVDs9nxbyUViSyqpBI2psO5gD/Mf+Wi9n7RLXLt2ym7RoUkA2w8h2YMqgAkeIbuoYDMA1nDCo+hF5J3v8/oN7U8SS67b3ZnUusFmVbSgslxdgUAhxtIJJMTPPGm7M6LVC4t5zbs6bu/DaRoCMXRtpQAgZ5iep9axXaDT3u7+06hR3t9yZJwbZt2wgA5SDIz5czWu0vaCz3Wn33Ee8xHeW/iU3LqkZtg4MsOggrV1ixPHpS2RlOak3e4bhV62tq5YTULdBdzDhw3dXFNvvNz/ABAHaT8PMnrmNxLiSsgtFT4LjlCGYYDNsiD0UgRPTrNUWhsNGqurH+rhhbwTuRidxKnIxb5+h96h8S4ncti2XCsG3gGTzQjdK9Of5elaODh3HVVyT+x1cBxccfEx8f8Ax076/L1+e5vzxSwNJcKC5vZQDcY+AEKqgMZI5bjjmBQ10t+6LTqxtk+JkMKuwwFMlCV8x15dKpuz3DRqrChwwVLm4qpAV9yFXBXePNhOOZ5yamaXiS6m6LNk77touGL7raAqjqfF0Egt8vaIRx405aeftC580ZZW4fl6WN7T9qblnUrbO1zbW0NwkqzyWJlh4dyOAR/XHp1vXpb0guFwu1JExAJwsiJ5kY59K8f1PBluut69c3vcL3CouQh2iAC2H3YHUGBW3LmFRpIAgylkswyeZmc9PLGKMpwhVkJ2jUcK14fv7ts7m8IAHi8QRZUx5GQfavOv2gaRrF06tdQZ1L93dUNHiCqSqkR4BsGCTkdIq5fU29NZYkuloCXhFEE43Sueo5eXWrDgul02s0oQulxHzsYqWEOSAV5gkjrFNHTOLcX1ApU+QG9r/tPCLqOx3hLdq4ZgtKWCWDGc7WIJI5hqwDdj5bcLiqJmN7SQTJyAfUcvrWw0WpQ2SgDBHgtbVLbKCABtB8l2ge4PWaYmjtCTscM2OSwAGYrAOAfFnGahLPWyaJzpu0ZO52QtjIvjYSQGO8TDKdiMykSolNwmZz5VacDOnsWtQ62g7rZbYveuXZSAxywC42ySoHOKm6vQEoy27lxSzI53KhXckeJQCNpMe2TioPGtd9k0jC2oF29vtFgqKk3Q28qoHkI/8mmjmjJ1afoBVZqdXwLQX9IuvbTQXtrfuAXLqz3viYnawEyeeOfSKxHGr1rT2rd7SahS/wCOyU3qbZhNhYjKmAYaeta/sd2x0I0un0r3dzjTiw9sI+4lUAI5RkA5mKxv7QlAsWxbDwbxnc27mrmAOmZ9BOOdaLipaZIq3pdxIOs7RWdXbVFssjoWhR+73Hk1sDzPMH8q5f4MBZtsjq12WF63uWVnaV645kesSMU3sXwxxftXntN3f3hVpEEhSCMEwQYPnW8Wwod7iqAbhQtOSQilY3AjoefSlzOEHV9PXv8AIScnOVsz3Ze/p7FhzqNNbuub6LLoW2o4UEg7GkjJjl6irZ9bpBp2ZdLbFxbtzdusIgFslh8aiIE4k8gJg1Iv6tLVi4httfYle7Vj4t4L7O8cR1cDl0HlWU1fau5bRt/DXUEks3e3CowB4X2kDly5UY704te/mKq5P/ozg/C7d281j7MxvLdM7rrLZtr8Q5g7khkAESfUZptzSpp7hsXUaLrXCQVyotQYDRKkAtn1Hzt+DcVuOqbCsOijf+LOSBmceIZ5TV5xazbukd4qNtBExJ8SbW3HzE/lVs9Y4qTfuvoUyLZNGW+wBLSMUa73TGFO2IdmLgwJn8U9I50P7Sthofdaa9dLLbzFsMLTG0wPxAfBODn1gbI6w9Aox/COk1k+3NlLunuuUXvFCMGCgNHeW1cgjPKJPktQxZsb8m+9CY27STI3GuLPdW9ctMsI1u3KB1buyQyspiVG8HwnzzTOzL3NRfuhmuFYV0liio0QDIxPpiQtC7H7Llm61w7t+1biGCrBCYJHOSchhkMsweR0vDNFZUtcsXHUXNhgDZgSR4eYPiNdE8kcNpr37sMpuXmsF2d01tdJ3rXWhd3eFt6HdbdgYQE4VZWZk7Y5AUO3wW3r109y/e7t3Z3S3KkJp7Y27oIkkkDkQBv95HxHQrb0moVbtx/DduwxHP4yMDlIJqJf1oHCLdwbQ/d7N5IDKjsFuBOuc/SqYciyJtchCvOs+z3C9q6WQsUs+EAAHwqYHmske5+eg09u1cUu/ie0LhO6RbYXQuBulg0pIOCCxxJx5wmvuAC2F8iFiTkeH8mq919thaVwXyLZCvtzvBypBn8JkEUZSikotdzr4XFHJNty329evb5bel2U2v0rLccbzG4xIEkHIJjFcqampUjxMAeoIzSqynEnPgMmp6Wq6HqJOoH4rZ91n5GImqDWdmFfUfaHI3Eqdo3BIURtAkwDiRJ/M0qVeGuIyR5MzxpE65w4jO0RLEmASN3RcjE5iqteE2lt3LbXLnjDSxAmWnccH1HWuUqePEz60TmqGdrb7ay0ums28qQFYkAGAS0A8sA1Q2gysVhSyX1uqzHmq3u55AQMgmMenSlSr0MUvKLep2ybc09y3fvaXvOabSSZDKVkAsEk5ueQyScVF4zeVkbcvisszASdjK5iWHnKdPKetKlXQq1xVdhYx/tuXzRN4HxTufuwg2kscEgiSOuf7NWXDrYtajfZt/vEXUMGeVDI10sDiWVpGPUjkaVKkz4oKbpdj0OGxQf4bHM15nNq/Tcj6DiJvuEbwj4gBECVDHlkjxH6VbniS9Qw92JE/IVylXlZcak9+7+w/wCI7wwy5PQuXoR+M65H091duTbbmWgY8vlWG+xRbWY3ghkMZ2sxSJ/wyKVKunhY6Y16/Y8pSbZe9jOIMlx7USndq4E/C+1NxHvuk+3rWsGvBMbYOPxEfWAaVKuTi0vE/QE5tOh2svoDCHcIEnPM84BAqGOC2tZcRLgMjcVYMQRgE8j6Cu0q5oSaybbbmjK8i+Zp9P2L0SWWuWrIN1bRfvGdztuKoMgE85E4EeorAdr4NouWY7WtN0GZcGBy8seppUq7NT8Ve+qOjLtJV73H9ixDMSZ8AIwcFtsmJHMbfPqOgrWnUJ+Itz6Y/Su0qnxL/uE5TaYHXaq2FUAH95bPTlvXoKV3X2zymfMYJ/v1pUqg3SEllaMN2n3Jqd1pzbU2lZlXEncV3RyBIIEil2S4j3d1kdcEEQPNQCp/6vrSpV6sVqwb9il3E1F7VNvQLbgEtILZOJGRyqg7Wm+s3UVQi2rtu4Cd3hu7Qf8ALl5VylXDglU47L26JQk7TMxoO80t23cae7IVvC3NbgJAI59D9K9C0gPdoR/AvX+UV2lXRxb1QTfO2B7nbqlgVaYIKnlyIgyOuJrL9vtarpYt2zsVCTEYZvCN5HkM+viOK7SocHJ00dWGKeJyHai7p2dW0rFrZW2lx2BDG9kE5APwhOVWHG1GzcZnwqsHAjdk+kM35UqVdebdw/X7A4Rf+mJQ2sidgPPOPOlSpVej08mSWt79Wf/Z" },
  { city: "Aten", accepts: ["aten", "athens", "athen"], image: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=800" },
  { city: "Kairo", accepts: ["kairo", "cairo"], image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800" },
  { city: "Moskva", accepts: ["moskva", "moscow"], image: "https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=800" },
  { city: "Tokyo", accepts: ["tokyo"], image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800" },
  { city: "Dubai", accepts: ["dubai"], image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800" },
  { city: "Barcelona", accepts: ["barcelona"], image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800" },
  { city: "Istanbul", accepts: ["istanbul", "konstantinopel"], image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800" },
  { city: "Machu Picchu", accepts: ["machu picchu", "machupicchu", "machu"], image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800" },
  { city: "Washington D.C.", accepts: ["washington", "washington dc", "washington d.c."], image: "https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=800" },
  { city: "Rom", accepts: ["rom", "rome", "roma"], image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800" },
  { city: "Amsterdam", accepts: ["amsterdam"], image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800" },
  { city: "Kapstaden", accepts: ["kapstaden", "cape town", "capetown"], image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800" },
  { city: "New Delhi", accepts: ["new delhi", "delhi", "newdelhi"], image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800" },
  { city: "Peking", accepts: ["peking", "beijing"], image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800" }
];

// ===== SPELSTATUS =====
let questions = [];
let currentIndex = 0;
let score = 0;
let timerInterval = null;
let timeLeft = 25;

// ===== HÄMTA ELEMENT =====
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const startBtn = document.getElementById("start-btn");
const guessBtn = document.getElementById("guess-btn");
const restartBtn = document.getElementById("restart-btn");
const saveBtn = document.getElementById("save-btn");
const cityInput = document.getElementById("city-input");
const playerNameInput = document.getElementById("player-name");
const landmarkImage = document.getElementById("landmark-image");
const feedbackEl = document.getElementById("feedback");
const finalScoreEl = document.getElementById("final-score");
const questionNumberEl = document.getElementById("question-number");
const timerText = document.getElementById("timer-text");
const timerBar = document.getElementById("timer-bar");

// ===== STARTA SPELET =====
function startGame() {
  score = 0;
  currentIndex = 0;
  questions = shuffle([...landmarks]);
  playerNameInput.value = "";

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");

  loadQuestion();
  loadHighscores();
}

// ===== BLANDA ARRAY =====
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ===== LADDA FRÅGA =====
function loadQuestion() {
  if (currentIndex >= 20) {
    endGame();
    return;
  }

  const landmark = questions[currentIndex];
  questionNumberEl.textContent = currentIndex + 1;
  landmarkImage.src = landmark.image;
  cityInput.value = "";
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  cityInput.disabled = false;
  guessBtn.disabled = false;
  cityInput.focus();

  startTimer();
}

// ===== TIMER =====
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 25;
  timerText.textContent = timeLeft;
  timerBar.style.width = "100%";
  timerBar.style.backgroundColor = "#538d4e";

  timerInterval = setInterval(() => {
    timeLeft--;
    timerText.textContent = timeLeft;
    timerBar.style.width = `${(timeLeft / 25) * 100}%`;

    if (timeLeft <= 10) {
      timerBar.style.backgroundColor = "#e53935";
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

// ===== TIMEOUT =====
function handleTimeout() {
  const landmark = questions[currentIndex];
  cityInput.disabled = true;
  guessBtn.disabled = true;
  feedbackEl.textContent = `Tiden är ute! Rätt svar: ${landmark.city}`;
  feedbackEl.className = "wrong";

  setTimeout(() => {
    currentIndex++;
    loadQuestion();
  }, 2000);
}

// ===== KONTROLLERA SVAR =====
function checkGuess() {
  const guess = cityInput.value.trim().toLowerCase();
  if (!guess) return;

  const landmark = questions[currentIndex];
  const isCorrect = landmark.accepts.includes(guess);

  clearInterval(timerInterval);
  cityInput.disabled = true;
  guessBtn.disabled = true;

  if (isCorrect) {
    score++;
    feedbackEl.textContent = `✅ Rätt! Det är ${landmark.city}!`;
    feedbackEl.className = "correct";
  } else {
    feedbackEl.textContent = `❌ Fel! Rätt svar: ${landmark.city}`;
    feedbackEl.className = "wrong";
  }

  setTimeout(() => {
    currentIndex++;
    loadQuestion();
  }, 2000);
}

// ===== AVSLUTA SPELET =====
function endGame() {
  clearInterval(timerInterval);
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  finalScoreEl.textContent = `Du fick ${score} av 20 rätt!`;
}

// ===== SUPABASE: SPARA =====
async function saveScore(name, points) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/highscores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    },
    body: JSON.stringify({ name: name, score: points })
  });
  return response.ok;
}

// ===== SUPABASE: HÄMTA =====
async function loadHighscores() {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/highscores?select=name,score&order=score.desc&limit=10`, {
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`
    }
  });
  const data = await response.json();
  renderHighscores(data);
}

// ===== RENDERA HIGHSCORE =====
function renderHighscores(scores) {
  const list = document.getElementById("highscore-list");
  list.innerHTML = "";
  scores.forEach(score => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${score.name}</span>
      <span class="score-points">${score.score} poäng</span>
    `;
    list.appendChild(li);
  });
}

// ===== EVENT LISTENERS =====
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

guessBtn.addEventListener("click", checkGuess);

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});

saveBtn.addEventListener("click", async () => {
  const name = playerNameInput.value.trim();
  if (!name) return;

  const ok = await saveScore(name, score);
  if (ok) {
    saveBtn.disabled = true;
    saveBtn.textContent = "Sparat!";
    await loadHighscores();
  }
});

landmarkImage.addEventListener("error", () => {
  landmarkImage.alt = "Kunde inte ladda bild";
  landmarkImage.style.background = "#1a1a1b";
});

// ===== LADDA HIGHSCORE VID START =====
loadHighscores();