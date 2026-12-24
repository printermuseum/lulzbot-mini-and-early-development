#! /bin/bash      
while :
do
    avrdude -s -b 1000000 -v -v -c avrispmkII -P usb:000200212345 -pm2560 -Uflash:w:/home/aleph/shared-j/devel/lulzbot/electronics/bootloader/Arduino-stk500v2-bootloader/goodHexFiles/stk500boot_v2_mega2560.hex:i  && MCU2560="\033[0;32m2560 Success!!" || MCU2560="\033[0;31m2560 FAILED TO PROGRAM !!!!!!!!!!!!!!!!"
    echo -e "${MCU2560}\033[0m"
    echo "Ctrl+C to quit any other key to program"
    read -t .1 -n 10000 discard # discard buffered input
    read -n 1 -s
done
