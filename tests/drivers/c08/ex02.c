#include "../driver.h"

#include "ft_abs.h"

int	main(int argc, char **argv)
{
	INPUTS("-42", "0", "7", "-2147483647");
	for (int i = 0; i < n_in; i++)
		printf("ABS(%d) = %d\n", atoi(in[i]), ABS(atoi(in[i])));
	printf("ABS(-1 - 2) = %d\n", ABS(-1 - 2));
	return (0);
}
