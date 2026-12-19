#include "../driver.h"

void	rush(int x, int y);

/* pairs: width height */
int	main(int argc, char **argv)
{
	INPUTS("5", "3", "5", "1", "1", "1", "1", "5", "4", "4", "0", "0");
	for (int i = 0; i + 1 < n_in; i += 2)
	{
		printf("rush(%d, %d)\n", atoi(in[i]), atoi(in[i + 1]));
		rush(atoi(in[i]), atoi(in[i + 1]));
	}
	return (0);
}
